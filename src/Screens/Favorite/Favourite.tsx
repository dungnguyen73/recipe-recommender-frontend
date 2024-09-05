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
import convertTotalTime from "@/Utils/convertTotalTime";
import checkImageLink from "@/Utils/checkImageLink";
import { Recipe } from "@/types";
import Toast from 'react-native-toast-message';

export interface IFavouriteProps {
  data: Recipe[];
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
        <Text style={{ fontSize: 18, fontWeight: '600', }}>Danh mục yêu thích</Text>
        <Pressable onPress={() => {}} />
      </View>
      {isLoading ?
        <Spinner style={{flex: 1, justifyContent: 'center', alignItems: 'center'}} />
        :
        <FlatList
          data={data}
          renderItem={({ item }) => {
            const totaltime = convertTotalTime(item.TotalTime);
            defaultImg = checkImageLink(item.Images) || "https://picsum.photos/700";
            return (
              <Pressable
                onPress={() => {
                  dispatch(setRecipe({ recipeId: item?.RecipeId }));
                  navigation.navigate(RootScreens.DETAIL as never);
                }}
                style={styles.cardBox}
                key={item.id}
              >
                <ImageBackground source={{ uri: defaultImg }} style={styles.img}>
                  <View style={{ justifyContent: 'flex-end', flexDirection: 'row', margin: 5 }}>
                    <IconButton
                      names="heart"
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
                      color="red"
                    />
                  </View>
                </ImageBackground>
                <View style={styles.footer}>
                  <Text style={styles.title}>{item.Name}</Text>
                  <Text style={styles.price}>Time to cook - {totaltime}</Text>
                </View>
              </Pressable>
            );
          }}
        />
      }
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: '5%',
    marginTop: 35,
  },
  img: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  price: {
    fontSize: 14,
    marginTop: 10,
  },
  cardBox: {
    marginHorizontal: '5%',
    marginBottom: 30,
    paddingBottom: 20,
    borderRadius: 20,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  footer: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
});
