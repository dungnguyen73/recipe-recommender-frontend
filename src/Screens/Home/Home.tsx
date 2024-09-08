import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Touchable,
  TouchableOpacity,
  Pressable,
  ScrollView,
  Keyboard,
  TextInput,
  TouchableWithoutFeedback,
  ActivityIndicator,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { Box } from "native-base";
import { RootScreens } from "..";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "@/Navigation";
import { setSearchKey, setRecipe } from "@/Store/reducers";
import { SafeAreaView } from "react-native-safe-area-context";

import { CardRecipe } from "@/Components";
import { useDispatch } from "react-redux";
import { CategoryCard } from "@/Components";

import { SearchBar } from "./SearchBar";
import Toast from "react-native-toast-message";
import { Recipe } from "@/types";
import { useGetRandomRecipesQuery } from "@/Services";

export interface IHomeProps {
  data: Recipe | any;
  isLoading: boolean;
  dataCategories: {
    id: string;
    imageUri: string;
    title: string;
  }[];
}

type HomeScreenNavigationProp = NavigationProp<RootStackParamList>;

export const Home = (props: IHomeProps) => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { data, isLoading, dataCategories } = props;
  const dispatch = useDispatch();

  const [dataSrc, setDataSrc] = useState<any[]>([]);

  const { data: randomRecipes, isLoading: isLoadingRecipes } =
    useGetRandomRecipesQuery({});

    console.log(randomRecipes)
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Recipes chào bạn</Text>
          <Text style={styles.headerTitle}>
            Hôm nay bạn muốn {"\n"}nấu món gì? 🤔{" "}
          </Text>
          {/* BELOW ARE THE LEGACY SEARCH BAR- DO NOT DELETE */}
          {/* Search bar component  */}
          {/* <View style={{ marginLeft: '5%', marginVertical: 0 }}>
            <Box alignItems="center" style={styles.inputContainer}>
              <Input
                w={{ base: "75%", md: "100%" }}
                size="2xl"
                InputLeftElement={<Icon as={<MaterialIcons name="search" />} size={5} ml="2" color="muted.400" />}
                placeholder="Search..."
                value={searchKeyword}
                onChangeText={setSearchKeyword}
                onSubmitEditing={() => Keyboard.dismiss()}
              />

              <Button
                style={{ marginLeft: 20 }}
                colorScheme='success'
                onPress={handleSearch}
              >
                <MaterialCommunityIcons name="tune-variant" size={24} color="white" />
              </Button>
            </Box>
          </View> */}
          <SearchBar />
          {/* End search bar component */}
        </View>
      </TouchableWithoutFeedback>

      <View style={styles.categoryContainer}>
        <Box>
          <View style={styles.heading}>
            <View>
              <Text style={styles.categorystyle}>Danh mục món ăn</Text>
            </View>
          </View>

          <FlatList
            removeClippedSubviews={false}
            showsHorizontalScrollIndicator={false}
            horizontal
            data={dataCategories.slice(0, 5)}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <CategoryCard
                onPress={() => {
                  dispatch(setSearchKey({ searchKey: item.id }));
                  navigation.navigate(RootScreens.SEARCHRESULT);
                }}
                imageUri={item.imageUri}
                title={item.title}
              />
            )}
          />
        </Box>
      </View>
      <View style={styles.recommendedContainer}>
        <Box style={styles.catalogContainer}>
          <Text
            style={{ marginRight: "40%", fontSize: 20, fontWeight: "bold" }}
          >
            Có thể bạn thích
          </Text>
          <Pressable
            onPress={() => {
              dispatch(setSearchKey({ searchKey: "" }));
              navigation.navigate(RootScreens.SEARCHRESULT);
            }}
          >
            <Text>Xem thêm</Text>
          </Pressable>
        </Box>
        {isLoading ? (
          // <Spinner style={{flex: 1, justifyContent: 'center', alignItems: 'center'}} />

          <SafeAreaView style={styles.loadingindicator}>
            <ActivityIndicator size="large" color="#e00f0f" />
            <Text>Loading...</Text>
          </SafeAreaView>
        ) : (
          <FlatList
            removeClippedSubviews={false}
            data={data ? data.slice(0, 6) : []}
            keyExtractor={(item) => item.RecipeId.toString()}
            numColumns={2}
            renderItem={({ item }) => (
              <CardRecipe
                onPress={() => {
                  dispatch(setRecipe({ recipeId: item?.RecipeId }));
                  navigation.navigate(RootScreens.DETAIL, {
                    authorId: item?.RecipeId,
                  });
                }}
                recipeId={item.RecipeId}
                name={item.Name}
                link={item.Images}
              />
            )}
          />
        )}
      </View>
      <Toast />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginTop: 12,
    marginLeft: "5%",
  },
  categoryContainer: {
    marginLeft: "5%",
  },
  inputContainer: {
    flexDirection: "row",
    marginVertical: 10,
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
  catalogContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 20,
    paddingHorizontal: 5,
  },
  heading: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    paddingHorizontal: 5,
    fontWeight: "bold",
  },
  categorystyle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
    marginVertical: 20,
  },
  recommendedContainer: {
    flex: 1,
    marginHorizontal: "5%",
    marginVertical: 25,
  },
  headerText: {
    marginLeft: 0, // Remove the left margin
    fontSize: 16, // Decrease the font size for the first text
    color: "#777", // Use a lighter color
    fontWeight: "bold", // Add bold weight
  },
  headerTitle: {
    marginLeft: 0, // Remove the left margin
    fontSize: 24,
    marginVertical: 10,
    fontWeight: "bold",
    color: "#333", // Use a darker color for the title
  },
  loadingindicator: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
});
