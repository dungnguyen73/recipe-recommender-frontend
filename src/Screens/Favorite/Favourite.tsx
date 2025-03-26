import React from "react";
import { View, Text, StyleSheet, FlatList, Pressable, ImageBackground, SafeAreaView } from "react-native";
import { FontAwesome } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from "expo-status-bar";
import { Spinner } from "native-base";
import { setRecipe } from "@/Store/reducers";
import { IconButton } from "@/Components";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "@/Store/reducers";
import { useRemoveFavoriteRecipeMutation } from "@/Services/users/index";
import { RecommendRecipe } from "@/types";
import { Recipe } from "@/types";
import Toast from 'react-native-toast-message';
import { checkImageLink, convertTotalTime } from "@/Utils";

const dataCategory = ["All", "Breakfast", "Lunch", "Dinner", "Desserts", "Drink", "Others"]
export interface IFavouriteProps {
  data: Recipe | any;
  isLoading: boolean;
}

export const Favourite = (props: IFavouriteProps) => {
  const { data, isLoading } = props;
  const { userData } = useSelector((state: any) => state.auth);
  const [removeFavoriteRecipe] = useRemoveFavoriteRecipeMutation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const showToast = (text1: string, text2: string) => {
    Toast.show({
      text1: text1,
      text2: text2,
      position: 'top',
      visibilityTime: 3000,
      autoHide: true,
    });
  };

  let defaultImg = "https://picsum.photos/700";

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>
        <Pressable onPress={() => { navigation.navigate(RootScreens.HOME as never); }} >
          <FontAwesome name="arrow-left" size={24} />
        </Pressable>
        <Text style={{ fontSize: 18, fontWeight: '600', }}> Favorites</Text>
        <Pressable onPress={() => { }} />
      </View>
      <View>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={dataCategory}
          keyExtractor={(index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.categoryContainer}>
              <Text style={styles.textCategory}>{item}</Text>
            </View>

          )
          }
        />
      </View>
      {isLoading ? (
        <Spinner style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} />
      ) : !Array.isArray(data) || (data.length === 1 && data[0] === undefined) || data.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
          <Text style={{ fontSize: 16, color: '#676767', textAlign: 'center' }}>
            You have no favorite recipes yet. Start adding your favorite dishes!
          </Text>
        </View>
      ) : (
        <FlatList
          data={data.slice(1)}
          renderItem={({ item }) => {
            // const totaltime = convertTotalTime(item.TotalTime);
            defaultImg = checkImageLink(item.image_url) || "https://picsum.photos/700";
            return (

              <View style={styles.card}>
                <ImageBackground source={{ uri: defaultImg }} style={styles.img} />

                <View style={styles.leftCard}>
                  <View style={styles.titleContainer} >
                    <Text style={[styles.title, { flexShrink: 1 }]} numberOfLines={1} ellipsizeMode="tail">{item.title}</Text>
                    <IconButton
                      names="heart"
                      widthIcon={20}
                      colorRadient={["transparent", "transparent"]}
                      widthButton={35}
                      onPress={() => {
                        removeFavoriteRecipe({ id: userData.user._id ?? '', favorite: [item?.RecipeId as never] });
                        const updatedUserData = {
                          ...userData,
                          user: {
                            ...userData.user,
                            favorite: userData.user.favorite.filter((id: number) => id !== item?.RecipeId),
                          },
                        };
                        dispatch(setUserData(updatedUserData));
                        showToast('Success', 'Thành công - món ăn đã được xóa khỏi danh mục yêu thích');
                      }}
                      color="#FF3B30"
                    />
                  </View>
                  <Text style={[styles.content, { width: "85%" }]} numberOfLines={2} ellipsizeMode="tail"> {item.Description}</Text>
                  {/* <Text style={styles.content}>Time to cook - {totaltime || "N/A"}</Text> */}
                </View>
              </View>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: '5%',
    marginTop: 35,
  },
  card: {
    flexDirection: 'row',
    justifyContent: "space-between",
    margin: 15,
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  img: {
    width: 150,
    height: 130,
    borderTopStartRadius: 15,
    borderBottomStartRadius: 15,
    overflow: 'hidden'
  },
  leftCard: {
    flex: 1,
    height: 130,
    backgroundColor: "#DADFE7",
    padding: 5,
    borderBottomEndRadius: 15,
    borderStartEndRadius: 15
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: 'center',
    marginLeft: 10
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },
  content: {
    fontSize: 12,
    marginTop: 10,
    color: "#676767",
    marginLeft: 10
  },

  categoryContainer: {
    marginLeft: 10,
    marginVertical: 10,
  },
  textCategory: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
    paddingHorizontal: 18,
    borderRadius: 15,
    borderWidth: 1,
    margin: 5,
    color: '#FF3B30',
    borderColor: '#FF3B30'

  },
});
