import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, Pressable, Image, ImageBackground, SafeAreaView } from "react-native";
import { Recipe, } from "@/Services";
import { FontAwesome } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';

import { StatusBar } from "expo-status-bar";
import { Spinner, Toast } from "native-base";
import { setRecipe } from "@/Store/reducers";
import { IconButton } from "@/Components";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "@/Store/reducers";
import { useRemoveFavoriteRecipeMutation } from "@/Services/users/index";

import convertTotalTime from "@/Utils/convertTotalTime";
import checkImageLink from "@/Utils/checkImageLink";

export interface IFavouriteProps {
  data: Recipe[];
  isLoading: boolean;
}

export const Favourite = (props: IFavouriteProps) => {
  const { data, isLoading } = props;
  const { userData } = useSelector((state: any) => state.auth);
  const [removeFavoriteRecipe] = useRemoveFavoriteRecipeMutation();
  const dispatch = useDispatch()
  const navigation = useNavigation();
  const showToast = (type1: string, text1: string, text2: string) => {
    Toast.show({
      type: type1,
      text1: text1,
      text2: text2
    });
  }
  let imageUri = "https://picsum.photos/700";

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>
        <Pressable onPress={() => {navigation.navigate(RootScreens.HOME as never);}} >
          <FontAwesome name="arrow-left" size={24} />
        </Pressable>
        <Text style={{ fontSize: 18, fontWeight: '600', }}>Danh mục yêu thích</Text>
        <Pressable onPress={() => {}} >
          {/* <SimpleLineIcons name="options-vertical" size={24} /> */}
        </Pressable>
      </View>
      { isLoading ?
        <Spinner style={{flex: 1, justifyContent: 'center', alignItems: 'center'}} />
      :
        <FlatList
          data={data}
          renderItem={({item, index}) => {
            const totaltime = convertTotalTime(item.TotalTime);
            if (item != undefined) {
              imageUri = checkImageLink(item.Images);
            }
            return (
              <Pressable
                onPress={() => {
                  dispatch(setRecipe({ recipeId: item?.RecipeId }));
                  navigation.navigate(RootScreens.DETAIL as never);
                }}
                style={styles.cardBox}
                key={item.id}>
                <ImageBackground source={{uri: imageUri !== '' ? imageUri : 'https://picsum.photos/700'}} style={styles.img}>
                  <View style={{justifyContent:'flex-end', flexDirection:'row', margin:5}}>
                    <IconButton names="heart" onPress={() => {
                          removeFavoriteRecipe({ id: userData.user._id ?? '', favorite: [item?.RecipeId as never] });
                          const updatedUserData = {
                              ...userData,
                              user: {
                                  ...userData.user,
                                  favorite: userData.user.favorite.filter((id: number) => id !== item?.RecipeId),
                              },
                          };
  
                          dispatch(setUserData(updatedUserData));
                          showToast('error', 'Success', 'Thành công - món ăn đã được xóa khỏi danh mục yêu thích');
                      }} color='red'/>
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
      <Toast/>
    </SafeAreaView>
  )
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
  button:{
    borderRadius: 20,
    backgroundColor: '#008000',height: 34,
    width: "40%", justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
    marginHorizontal:10
  }
});
