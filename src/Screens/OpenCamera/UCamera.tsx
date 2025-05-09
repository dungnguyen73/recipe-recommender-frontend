import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, Dimensions, Platform, Image, FlatList } from "react-native";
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
import { useDispatch } from "react-redux";
import { IngredientDetectionRes, RecommendRecipe, RecipeByIngredientResponse, RecipeRes, User } from "@/Types";
import { setRecipe } from "@/Store/reducers";
import { RootStackParamList } from "@/Navigation";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { setIngredients } from "@/Store/reducers";
import { clearIngredients } from "@/Store/reducers/home";
import {
  useDetectImageMutation,
  useDetectImageMutationYolo,
  useLazyGetRecipeInformationQuery,
  useLazySearchRecipesByIngredientsQuery,
  useRecommenderRecipeMutation,
  useDetectImageMutationFromOpenAI,
} from "@/Services";
import { Config } from "@/Config";
import { ActivityIndicator } from "react-native-paper";
import { useTypedSelector } from "@/Store";
import { MaterialIcons } from "@expo/vector-icons";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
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

const screenWidth = Dimensions.get('window').width;
const itemWidth = (screenWidth - 40) / 3;
/**
 * UCamera component is responsible for capturing images using the device's camera,
 * picking images from the gallery, and detecting ingredients from the captured or selected images.
 * It also handles navigation and dispatching actions to the Redux store.
 *
 * @param {IOCameraProps} props - The properties passed to the UCamera component.
 *
 * @returns {JSX.Element} The rendered component.
 *
 * @component
 *
 * @example
 * <UCamera />
 *
 * @remarks
 * This component uses various hooks and libraries such as `useNavigation`, `useDispatch`, `useTypedSelector`,
 * `useState`, `useEffect`, `Camera`, `ImagePicker`, `MediaLibrary`, and custom hooks for API calls.
 *
 * The component handles the following functionalities:
 * - Requesting camera permissions.
 * - Capturing images using the device's camera.
 * - Picking images from the device's gallery.
 * - Detecting ingredients from the captured or selected images.
 * - Navigating to different screens.
 * - Dispatching actions to the Redux store.
 * - Displaying the detected ingredients and recommended recipes.
 *
 * The component maintains various states such as camera permissions, camera instance, captured image URI,
 * flash mode, image padding, camera ratio, ingredient list, and recommended recipes.
 *
 * The component also includes several helper functions:
 * - `handlePress`: Navigates to the home screen.
 * - `handlePostRecipe`: Posts the detected ingredients to get recommended recipes.
 * - `prepareRatio`: Prepares the camera ratio for Android devices.
 * - `setCameraReady`: Sets the camera ready state.
 * - `takePicture`: Captures an image using the camera.
 * - `saveImage`: Saves the captured image to the device's library.
 * - `pickImage`: Picks an image from the device's gallery.
 * - `handleSubmittedImage`: Processes the captured or selected image URI.
 * - `handleDetectionResponse`: Handles the response from the ingredient detection API.
 *
 * The component conditionally renders the camera view or the captured image view based on the state.
 */
/**
 * UCamera component handles the camera functionality within the application.
 * It allows users to take pictures, pick images from the gallery, and detect ingredients from the captured images.
 * The detected ingredients are then used to recommend recipes.
 *
 * @param {IOCameraProps} props - The properties passed to the UCamera component.
 *
 * @returns {JSX.Element} The rendered component.
 *
 * @component
 * @example
 * return (
 *   <UCamera />
 * )
 *
 * @remarks
 * - The component requests camera permissions on mount.
 * - It handles the camera ratio for Android devices to match the screen ratio.
 * - Users can toggle the flash mode, take pictures, and pick images from the gallery.
 * - Captured images are processed to detect ingredients and recommend recipes.
 * - The detected ingredients and recommended recipes are displayed to the user.
 *
 * @function
 * @name UCamera
 */


const UCamera = (props: IOCameraProps) => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch();
  const handlePress = () => {
    dispatch(clearIngredients());
    navigation.navigate(RootScreens.HOME as never);
  };

  const [isDetectionComplete, setIsDetectionComplete] = useState(false);
  const [isRecipeLoading, setIsRecipeLoading] = useState(false);
  const [recipeRes, setRecipeRes] = useState<RecommendRecipe[] | null>(null);
  const [recommenderRecipe] = useRecommenderRecipeMutation();

  const handlePostRecipe = async () => {

    const recipeData = { query: ingredientList.join(",") };
    try {
      setIsRecipeLoading(true);
      recommenderRecipe(recipeData).unwrap()
        .then((res) => {
          setRecipeRes(res.data);
          setIsRecipeLoading(false);
        })
        .catch((e) => console.error("Error posting recipe:", e));
    } catch (err) {
      console.error("Error posting recipe:", err);
    }
  };


  const ingredientList = useTypedSelector(state => state.home.ingredientId);
  console.log(ingredientList);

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

  const [recipesData, setRecipesData] = useState<RecommendRecipe[]>(
    []
  );

  const [roboflowDetection , {isLoading: isDetecting}] = useDetectImageMutation();
  const [yoloDetection] = useDetectImageMutationYolo();
  const [openaiDetection] = useDetectImageMutationFromOpenAI();

  const enum DetectionModel {
    ROBOFLOW = "roboflow",
    YOLO = "yolo",
    OPENAI = "openai",
  }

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


  const takePicture = async () => {
    if (camera) {
      try {
        const photo = await camera.takePictureAsync({base64: true});
        setCapturedImage(photo.uri);
        handleImageDetection(photo.base64 ?? "", DetectionModel.OPENAI);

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
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
      base64: true,
    });

    if (!result.canceled) {
      setCapturedImage(result.assets[0].uri);
      handleImageDetection(result.assets[0].base64 ?? "", DetectionModel.OPENAI);
    }
  };

  const handleImageDetection = async (data: string, model: DetectionModel) => {
    try {
      setIsDetectionComplete(false);

      let response;
      switch (model) {
        case DetectionModel.ROBOFLOW:
          response = await roboflowDetection({ image: data }).unwrap();
          break;
        case DetectionModel.YOLO:
          response = await yoloDetection({ image: data }).unwrap();
          break;
        case DetectionModel.OPENAI:
          response = await openaiDetection({ image: data }).unwrap();
          break;
        default:
          throw new Error("Invalid model specified");
      }
      handleDetectionResponse(response);
      setIsDetectionComplete(true);
    } catch (error) {
      console.error("Error processing image URI:", error);
      setIsDetectionComplete(true);
    }
  }

  const handleDetectionResponse = async (data?: any) => {
    if (data.ingredients.length === 0) {
      setRecipeRes([]);
      setIsRecipeLoading(false);
      return;
    }
    data.ingredients.map((ingredient: string) =>{
      dispatch(setIngredients({ ingredientId: ingredient }));
    })
    
    if(data?.outputs?.[0]?.label_visualization) {
      setCapturedImage(`data:image/png;base64,${data.outputs[0].label_visualization.value}` );
    }

    const recipeData = { query: data.ingredients.join(",") };
    console.log(recipeData);
    setIsRecipeLoading(true);
    recommenderRecipe(recipeData).unwrap()
      .then((res) => {
        setRecipeRes(res.data);
        setIsRecipeLoading(false);
      })
      .catch((e) => {
        console.error("Error posting recipe:", e)
        setIsRecipeLoading(false);
      });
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
                  color={"white"} onPress={() => {
                    dispatch(clearIngredients())
                    setCapturedImage(null)
                    setRecipeRes(null)
                  }}>
                </IconButton>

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
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ color: '#fff', padding: 10 }}>Ingredients</Text>
                  {isDetectionComplete && ( 
                    <View style={{ flexDirection: 'row', gap: 20, alignItems: 'center' }}>
                      <IconButton names="edit" color={"white"} widthButton={35} widthIcon={17}
                        onPress={() => { 
                          navigation.navigate(RootScreens.INSERT_INGREDIENTS as never); 
                        }} 
                      />
                      <IconButton names="search" color={"white"} onPress={handlePostRecipe} widthButton={35} widthIcon={17} />
                    </View>
                  )}
                </View>
                {
                  !isDetectionComplete ? (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 10 }}>
                      <ActivityIndicator size="small" color="#00ff00" />
                      <Text style={{ color: '#fff', marginTop: 10, fontSize: 13 }}> Detection is in-progress, please wait...</Text>
                    </View>
                  ) : ingredientList.length === 0 ? (
                    <>
                      <View style={{ flex: 1, justifyContent: "flex-end", alignItems: "center" }}>
                        <Text style={{ flex: 1, justifyContent: "flex-end", color: '#fff', marginTop: 30 }}>No ingredients detected, please input</Text>
                        <View style={{
                          flexDirection: 'row',
                          justifyContent: 'center',
                          gap: 20,
                        }}>
                          <IconButton names="edit" color={"white"} onPress={() => {
                            navigation.navigate(RootScreens.INSERT_INGREDIENTS as never);
                          }} />
                          <IconButton names="search" color={"gray"} />
                        </View>
                      </View>
                    </>
                  ) : (
                    <>
                      <ScrollView contentContainerStyle={{ flexWrap: 'wrap', flexDirection: 'row' }} style={{ flex: 1 }}>
                        {ingredientList.map((item, index) => (
                          <View key={index} style={{
                            padding: 5,
                            borderRadius: 20,
                            borderWidth: 1,
                            backgroundColor: "#fff",
                            margin: 5,
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: "flex-start",
                            alignItems: 'center',
                            flexBasis: '30%',
                          }}>
                            <MaterialIcons name="check-circle" size={13} color="green" />
                            <Text style={{ marginLeft:2, color: '#000', fontSize:13 }} numberOfLines={1}>{item}</Text>
                          </View>
                        ))}
                      </ScrollView>
                    
                    </>
                  )
                }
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
              <ScrollView horizontal={true} keyboardShouldPersistTaps="always">
                {!isRecipeLoading ? (
                  recipeRes?.map((recipe: RecommendRecipe) => (
                    <CardRecipe
                      key={recipe.RecipeId}
                      link={recipe.image_url}
                      onPress={() => {
                        dispatch(setRecipe({ recipeId: recipe.RecipeId }));
                        navigation.navigate(RootScreens.DETAIL, { authorId: recipe.RecipeId });
                      }}
                      name={recipe.title}
                      recipeId={recipe.RecipeId}
                    />
                  ))
                ) : (
                  <View style={{ width: screenWidth, justifyContent: "center", alignItems: "center", paddingVertical: 20 }}>
                    <ActivityIndicator size="small" color="#0000ff" />
                    <Text style={{ marginTop: 10, fontSize: 14, color: "#555" }}>
                      Generating recipe suggestions 🍳
                    </Text>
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

export default UCamera;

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