
import { i18n, LocalizationKey } from "@/Localization";
import React, { useState, useEffect } from "react";
import { Alert, View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, TouchableOpacity, } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Icon, Box, } from "native-base";
import { Recipe, } from "@/Services";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconButton } from "@/Components";
import { FontAwesome } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
import Modal from "react-native-modal";
import { Button } from "@/Components";
import { ScrollView } from 'react-native';
import autoMergeLevel1 from "redux-persist/es/stateReconciler/autoMergeLevel1";
import { convertTotalTime } from '@/Services/recipe/index'
import { checkImageLink } from "@/Services/recipe/index"
import { useAddFavoriteRecipeMutation, useRemoveFavoriteRecipeMutation } from "@/Services/users/index";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "@/Store/reducers";
import Toast from 'react-native-toast-message';

export interface IHomeDetails {
  data: Recipe | undefined;
  isLoading: boolean;
  route: any
}
const widthImage = Dimensions.get('screen').width - 1;


export const HomeDetails = (props: IHomeDetails) => {
  const { data, isLoading, route } = props;
  const { userData } = useSelector((state: any) => state.auth);
  const dispatch = useDispatch();
  const [addFavoriteRecipe] = useAddFavoriteRecipeMutation();
  const [removeFavoriteRecipe] = useRemoveFavoriteRecipeMutation();
  const showToast = (type1: string, text1: string, text2: string) => {
    Toast.show({
      type: type1,
      text1: text1,
      text2: text2
    });
  }
  const [color, setColor] = useState('white');
  if (userData) {
    useEffect(() => {
      if (userData.user.favorite.includes(data?.RecipeId)) {
          setColor('red');
      } else {
          setColor('white');
      }
    }, [userData, data?.RecipeId]);
  }
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };
  const handlePress = () => {
    navigation.navigate(RootScreens.HOME as never);
  }
  let imglink = "https://picsum.photos/700";
  if (data !== undefined) {
    imglink = data.Images
    imglink = checkImageLink(imglink)
  }
  const ingredientQuantitiesList = (data !== undefined) ? data?.RecipeIngredientQuantities.toString().slice(3, -2).split('", "') : [];
  const ingredientPartsList = (data !== undefined) ? data?.RecipeIngredientParts.toString().slice(3, -2).split('", "') : [];
  const totaltime = (data !== undefined) ? convertTotalTime(data.TotalTime) : "Figure out yourself!";
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>
        <Pressable onPress={handlePress} >
          <FontAwesome name="arrow-left" size={24} />
        </Pressable>
        <Text style={{ fontSize: 18, fontWeight: '600', }}>Món ăn chi tiết</Text>
        <Pressable onPress={() => setModalVisible(true)} >
          <SimpleLineIcons name="options-vertical" size={24} />
        </Pressable>
      </View>
      { isLoading ?
        <Spinner style={{ flex: 1 }} />
      : 
        <>
          <ScrollView  style={styles.scrollview}>
            <ImageBackground
              source={{ uri: imglink }}
              resizeMode="cover"
              style={styles.cardImage}
            >
              <View style={{justifyContent:'flex-end', flexDirection:'row', margin:5}}>
                {userData ?
                  <IconButton names="heart" onPress={() => {
                    if (userData.user.favorite.includes(data?.RecipeId)) {
                      removeFavoriteRecipe({ id: userData.user._id ?? '', favorite: [data?.RecipeId as never] });
                      const updatedUserData = {
                          ...userData,
                          user: {
                              ...userData.user,
                              favorite: userData.user.favorite.filter((id: number) => id !== data?.RecipeId),
                          },
                      };
                      setColor('white');
                      dispatch(setUserData(updatedUserData));
                      showToast('error', 'Success', 'Thành công - món ăn đã được xóa khỏi danh mục yêu thích');
                      return;
                    }
                    addFavoriteRecipe({ id: userData.user._id ?? '', favorite: [data?.RecipeId as never] });
                    const updatedUserData = {
                        ...userData,
                        user: {
                            ...userData.user,
                            favorite: [...userData.user.favorite, data?.RecipeId],
                        },
                    };
                    setColor('red');
                    dispatch(setUserData(updatedUserData));
                    showToast('success', 'Success', 'Thành công - món ăn thêm vào danh mục yêu thích');
                  }} color={color}/>
                : null}
              </View>
            </ImageBackground>
            <Text style={{ fontSize: 24, marginHorizontal: 10, }}>{data?.Name}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginVertical: 10 }}>
              <Text>Author: {data?.AuthorName}</Text>
              <Text>{"TotalTime: " + totaltime}</Text>
            </View>

            <Text style={{ marginHorizontal: 10, marginVertical: 10 }}>Description: {data?.Description}</Text>
            <Text style={styles.ingredientsTitle}>Ingredients:</Text>
            <View style={styles.ingredientsList}>
              {ingredientPartsList.map((ingredient, index) => (
                <View key={index} style={styles.ingredientItem}>
                  <Text>
                    {"- " + ingredient + (ingredientQuantitiesList[index] !== undefined ? (': ' + ingredientQuantitiesList[index]) : " ")}
                    {index !== ingredientPartsList.length - 1 && '\n '}
                  </Text>
                </View>
              ))}
            </View>
            {/* <Text style={{ marginHorizontal: 10 }}>
              {ingredientPartsList}
              </Text> */}
            
            <Modal
              isVisible={modalVisible}
              // onModalHide={() => setModalVisible(false)}
              onBackdropPress={toggleModal} // Close modal when clicking outside
              backdropOpacity={0.5}

            >
              <View style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                marginTop: 22
              }}>
                <View style={styles.modalContainer}>
                  <Text>Home</Text>
                  <Text>Camera</Text>
                  <Text>Favourite</Text>

                </View>
              </View>
            </Modal>
          </ScrollView>
          <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
            <Button title="Xem chi tiết" onPress={() => { navigation.navigate(RootScreens.DETAILALL as never); }} ></Button>
          </View>
          <Toast/>
        </>
      }
    </SafeAreaView>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    //alignItems: "center",
    //justifyContent: "center",
  },
  cardImage: {
    height: 200,
    width: widthImage,
    overflow: 'hidden',
    marginVertical: 10
  },
  modalContainer: {
    width: '95%',
    height: 60,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 30,
    borderRadius: 20,
    alignItems: 'center',
    paddingHorizontal: 10
  },
  modalContainer1: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    width: 155,
    height: 300
  },
  ingredientsTitle: {
    marginHorizontal: 10,
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },
  ingredientsList: {
    paddingLeft: 20,
    marginHorizontal: 10,
    marginVertical: 10, // Adjust margin top as needed
  },
  ingredientItem: {
    paddingVertical: 2, // Adjust padding as needed

  },
  scrollview:{
    marginBottom: '15%'
  }
});
