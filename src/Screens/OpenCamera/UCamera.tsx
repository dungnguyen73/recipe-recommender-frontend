import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  Dimensions,
  Platform,
  Image,
  FlatList,
} from "react-native";
import { Camera, FlashMode } from "expo-camera/legacy";
import * as MediaLibrary from "expo-media-library";

import { RootScreens } from "@/Screens";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CameraIcon, IconButton } from "@/Components";
import { ScrollView } from "native-base";
import * as ImagePicker from "expo-image-picker";
import { CardRecipe } from "@/Components";
import * as FileSystem from "expo-file-system";

import {
  IngredientDetectionRes,
  RecipeByIngredientResponse,
  User,
} from "@/Types";

import {
  useDetectIngredientsMutation,
  useLazyGetRecipeInformationQuery,
  useLazySearchRecipesByIngredientsQuery,
} from "@/Services";
import { Config } from "@/Config";
import { ActivityIndicator } from "react-native-paper";
import { useTypedSelector } from "@/Store";
import { MaterialIcons } from "@expo/vector-icons";

export interface IOCameraProps {
  data?: User;
  isLoading: boolean;
}

interface realRatios {
  [key: string]: number;
}

interface distances {
  [key: string]: number;
}

export const UCamera = (props: IOCameraProps) => {
  const navigation = useNavigation();
  const handlePress = () => {
    navigation.navigate(RootScreens.HOME as never);
  };

  const ingredientList = useTypedSelector(state => state.home.ingredientId);
  // console.log('Selected ingredients:', ingredientList);

  const [getRecipeInforById] = useLazyGetRecipeInformationQuery();
  const handleNavigateToRecipeDetail = (recipeId: number) => {
    navigation.navigate(
      RootScreens.DETAILv2 as never,
      { recipeId: recipeId } as never
    );
  };

  const [hasCameraPermission, setHasCameraPermission] =
    useState<boolean>(false);
  const [camera, setCamera] = useState<Camera | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [flash, setFlash] = useState(FlashMode.off);

  const { height, width } = Dimensions.get("window");
  const screenRatio = height / width;
  const [imagePadding, setImagePadding] = useState(0);
  const [ratio, setRatio] = useState("4:3");
  const [isRatioSet, setIsRatioSet] = useState<boolean>(false);

  const [recipesData, setRecipesData] = useState<RecipeByIngredientResponse[]>(
    []
  );
  const [detecIngredient] = useDetectIngredientsMutation();
  const [getRecipesByIngredient, { isLoading: isLoadingRecipes }] =
    useLazySearchRecipesByIngredientsQuery();

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(status === "granted");
    })();
  }, []);

  const prepareRatio = async () => {
    let desiredRatio = "4:3";
    if (Platform.OS === "android" && camera) {
      const ratios = await camera.getSupportedRatiosAsync();
      let distances: distances = {};
      let realRatios: realRatios = {};
      let minDistance: string | null = null;
      for (const ratio of ratios) {
        const parts = ratio.split(":");
        const realRatio = parseInt(parts[0]) / parseInt(parts[1]);
        realRatios[ratio] = realRatio;
        const distance = screenRatio - realRatio;
        distances[ratio] = realRatio;
        if (
          minDistance === null ||
          (distance >= 0 && distance < distances[minDistance])
        ) {
          minDistance = ratio;
        }
      }
      if (minDistance) desiredRatio = minDistance;
      const remainder = Math.floor(
        (height - realRatios[desiredRatio] * width) / 2
      );
      setImagePadding(remainder);
      setRatio(desiredRatio);
      setIsRatioSet(true);
    }
  };

  const setCameraReady = async () => {
    if (isRatioSet) {
      await prepareRatio();
    }
  };

  const handleSubmittedImageUri = async (data: string) => {
    try {
      const base64Image = await FileSystem.readAsStringAsync(data, {
        encoding: FileSystem.EncodingType.Base64,
      });

      detecIngredient(base64Image)
        .unwrap()
        .then((res) => {
          console.log("Ingredient detection successful", res);
          handleIngredientDetectionRes(res);
        })
        .catch((e) => console.error("Ingredient detection error:", e));
    } catch (error) {
      console.error("Error processing image URI:", error);
    }
  };

  const handleIngredientDetectionRes = (data: IngredientDetectionRes) => {
    const ingredients = [
      ...(new Set(data?.predictions?.map((pred) => pred.class)) ?? []),
    ].join(",");

    getRecipesByIngredient({
      ingredients: ingredients || "chicken,butter,bread",
      number: 6,
    })
      .unwrap()
      .then((res) => setRecipesData(res))
      .catch((err) => console.error(err));
  };

  const takePicture = async () => {
    if (camera) {
      try {
        const photo = await camera.takePictureAsync();
        setCapturedImage(photo.uri);

        // Handle image submission
        handleSubmittedImageUri(photo.uri);

        // Save to library
        await MediaLibrary.saveToLibraryAsync(photo.uri);
        alert("Picture saved!");
      } catch (error) {
        console.error("Failed to take or save the picture:", error);
      }
    }
  };

  const saveImage = async (uri: string) => {
    if (uri) {
      try {
        await MediaLibrary.saveToLibraryAsync(uri);
        alert("Picture saved!");
      } catch (error) {
        console.error("Failed to save the picture:", error);
      }
    }
  };

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setCapturedImage(result.assets[0].uri);
      handleSubmittedImageUri(result.assets[0].uri);
    }
  };

  if (hasCameraPermission === null) {
    return (
      <View style={styles.information}>
        <Text>Waiting for camera permissions...</Text>
      </View>
    );
  } else if (hasCameraPermission === false) {
    return (
      <View style={styles.information}>
        <Text>No access to camera</Text>
      </View>
    );
  } else {
    return (
      <View style={styles.container}>
        {!capturedImage ? (
          <React.Fragment>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                padding: 60,
                paddingHorizontal: 20,
              }}
            >
              <IconButton names="times" onPress={handlePress}></IconButton>

              <IconButton
                names="flash"
                onPress={() => {
                  setFlash(
                    flash === FlashMode.off ? FlashMode.on : FlashMode.off
                  );
                }}
              ></IconButton>
            </View>
            <Camera
              style={styles.camera}
              flashMode={flash}
              onCameraReady={setCameraReady}
              ratio={ratio}
              ref={(ref) => setCamera(ref)}
            ></Camera>
            <View
              style={{ alignItems: "center", marginBottom: 60, padding: 30 }}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  width: "100%",
                }}
              >
                <IconButton names="photo" onPress={pickImage} />
                <CameraIcon onPress={takePicture} />
                <IconButton names="edit" onPress={() => { }} />
              </View>
            </View>
          </React.Fragment>
        ) : (
          <SafeAreaView style={{ flex: 1 }}>
            <View style={{ flex: 4 }}>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  padding: 5,
                  paddingHorizontal: 20,
                }}
              >
                <IconButton names="times" colorRadient={["transparent", "transparent"]}
                  color={"white"} onPress={() => setCapturedImage(null)} ></IconButton>

                <IconButton
                  names="home"
                  colorRadient={["transparent", "transparent"]}

                  color={"white"}
                  onPress={handlePress}
                ></IconButton>
              </View>
              <Image
                source={{ uri: capturedImage }}
                style={styles.capturedImage}
              />
              <View style={{ padding: 10, height: 200, justifyContent: "space-between" }}>
                <Text style={{ color: '#fff', padding: 10, }}>Ingredients</Text>
                <FlatList
                  data={ingredientList}
                  numColumns={3}
                  keyExtractor={(item, index) => index.toString()}
                  renderItem={({ item }) => (
                    <View style={{ padding: 10,borderRadius:20, borderWidth:1,backgroundColor:"#fff", margin: 5, display:'flex', flexDirection:'row', justifyContent: "space-between",
                      alignItems: 'center',}}>
                      <Text style={{ color: '#000', }}>{item}</Text>
                      <MaterialIcons name="check-circle" size={20} color="green" />
                    </View>

                  )}
                />
                <View style={{ flex: 1, justifyContent: "flex-end", alignItems: "center" }}>
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    gap: 20,
                  }}>
                    <IconButton names="edit" color={"white"} onPress={() => { navigation.navigate(RootScreens.INSERT_INGREDIENTS as never) }} />
                    <IconButton names="search" color={"white"} />
                  </View>
                </View>
              </View>

            </View>
            <View
              style={{
                flex: 2,
                backgroundColor: "#fff",
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
              }}
            >
              <Text style={{ margin: 20 }}>Top result</Text>
              <ScrollView horizontal={true}>
                {recipesData ? (
                  recipesData?.map((recipe: RecipeByIngredientResponse) => (
                    <CardRecipe
                      key={recipe.id}
                      link={recipe.image}
                      onPress={() => {
                        handleNavigateToRecipeDetail(recipe.id);
                      }}
                      name={recipe.title}
                    />
                  ))
                ) : (
                  <View
                    style={{
                      flex: 1,
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <ActivityIndicator size="large" color="#0000ff" />
                  </View>
                )}
              </ScrollView>
            </View>
          </SafeAreaView>
        )}
      </View>
    );
  }
};

const styles = StyleSheet.create({
  information: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
  },
  camera: {
    flex: 1,
  },
  capturedImage: {
    flex: 1,
  },
  titleContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Add a background to make the title more readable
    padding: 10, // Adjust as needed
    borderRadius: 10,
  },
  cardImage: {
    // width: '100%',
    height: 200,
    borderRadius: 10,
    overflow: "hidden",
  },
  gradient: {
    flexWrap: "wrap",
    // ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    height: 60,
  },
});
