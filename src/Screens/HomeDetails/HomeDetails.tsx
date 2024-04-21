// // import { i18n, LocalizationKey } from "@/Localization";
// // import React, { useEffect, useState } from "react";
// // import { View, Text, StyleSheet, FlatList, Touchable, TouchableOpacity } from "react-native";
// // import { StatusBar } from "expo-status-bar";
// // import { HStack, Spinner, Heading, Button } from "native-base";
// // import { User, Recipe } from "@/Services";
// // import { RootScreens } from "..";
// // import { isEmbeddedLaunch } from "expo-updates";
// // import { useNavigation, NavigationProp } from '@react-navigation/native';
// // import { RootStackParamList } from "@/Navigation";
// // import { useSelector } from "react-redux";
// // import { RouteProp } from "@react-navigation/native";


// // export interface IHomeDetailsProps {
// //   data: User | undefined;
// //   recipeData: Recipe | undefined;
// //   isLoading: boolean;
// //   navigation: any;
// //   route: any
// // }
// // // type Recipe = {
// // //   id: string,
// // //   AuthorName: string,
// // //   RecipeId: number,
// // //   RecipeCategory: string
// // // }

// // export const HomeDetails = (props: IHomeDetailsProps) => {
// //   const { data, isLoading, navigation , route, recipeData} = props;
// //   //console.log(navigation, route.params);
// //   const id = route.params;
// //   console.log(id);
// //   // const [recipe, setRecipe] = useState<Recipe | null>(null);

// //   // const { authorId } = route.params;

// //   // const getData = async (id: number) => {
// //   //   try {
// //   //     const response = await fetch(`http://192.168.0.2:3000/recipes/getbyId/${id}`);
// //   //     if (!response.ok) {
// //   //       throw new Error('Failed to fetch recipe');
// //   //     }
// //   //     const json = await response.json();
// //   //     setRecipe(json);
// //   //   } catch (error) {
// //   //     console.log('Error fetching recipe:', error);
// //   //   }
// //   // }

// //   // useEffect(() => {
// //   //   getData(authorId);
// //   // }, [authorId]);

// //   if (!recipeData) {
// //     return (
// //       <View style={styles.container}>
// //         {/* Display loading spinner or placeholder */}
// //       </View>
// //     );
// //   }

// //   const { AuthorName, RecipeId, RecipeCategory } = recipeData;
// //   console.log("Author Name:", AuthorName);
// //   console.log("Recipe Id:", RecipeId);
// //   console.log("Recipe Category:", RecipeCategory);

// //   return (
// //     <View style={styles.container}>

// //     </View>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     backgroundColor: "#fff",
// //     alignItems: "center",
// //     justifyContent: "center",
// //   },
// // });

// import { i18n, LocalizationKey } from "@/Localization";
// import React from "react";
// import { View, Text, StyleSheet } from "react-native";
// import { StatusBar } from "expo-status-bar";
// import { HStack, Spinner, Heading } from "native-base";
// import { Recipe, User } from "@/Services";

// export interface IHomeDetails {
//   data: Recipe | undefined;
//   isLoading: boolean;
//   route :any
// }

// export const HomeDetails = (props: IHomeDetails) => {
//   const { data, isLoading, route } = props;
//   console.log(data);
//  console.log(route.params);
//   return (
//     <View style={styles.container}>
//       <StatusBar style="auto" />
//       {isLoading ? (
//         <HStack space={2} justifyContent="center">
//           <Spinner accessibilityLabel="Loading posts" />
//           <Heading color="primary.500" fontSize="md">
//             {i18n.t(LocalizationKey.LOADING)}
//           </Heading>
//         </HStack>
//       ) : (
//         <>
//           <Text>{i18n.t(LocalizationKey.HOME)}</Text>
//           <Heading color="primary.500" fontSize="md">
//             {data?.AuthorName}
//           </Heading>
//         </>
//       )}
//       {/* <Text>{data?.AuthorName}</Text> */}

//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//     alignItems: "center",
//     justifyContent: "center",
//   },
// });
import { i18n, LocalizationKey } from "@/Localization";
import React,{useState} from "react";
import { View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, TouchableOpacity,  } from "react-native";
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
import {Button} from "@/Components";
export interface IHomeDetails {
  data: Recipe | undefined;
  isLoading: boolean;
  route: any
}
const widthImage = Dimensions.get('screen').width - 1;

export const HomeDetails = (props: IHomeDetails) => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const toggleModal = () => {
    setModalVisible(!modalVisible);
  };
  const handlePress = () => {
    navigation.navigate(RootScreens.HOME as never);
  }
  const { data, isLoading, route } = props;
  console.log(route.params);
  // console.log(data);
  return (
    <SafeAreaView style={styles.container}>
      {/* <StatusBar style="auto" />
      {isLoading ? (
        <HStack space={2} justifyContent="center">
          <Spinner accessibilityLabel="Loading posts" />
          <Heading color="primary.500" fontSize="md">
            {i18n.t(LocalizationKey.LOADING)}
          </Heading>
        </HStack>
      ) : (
        <>
          <Text>{i18n.t(LocalizationKey.HOME)}</Text>
          <Heading color="primary.500" fontSize="md">
            {data?.AuthorName}
          </Heading>
        </>
      )} */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginVertical: 10 }}>
        <Pressable onPress={handlePress} >
          <FontAwesome name="arrow-left" size={24} />
        </Pressable>
        <Text style={{ fontSize: 18 }}>Món ăn chi tiết</Text>
        <Pressable onPress={() => setModalVisible(true)} >
          <SimpleLineIcons name="options-vertical" size={24} />
        </Pressable>
      </View>
      <ImageBackground
        source={{ uri: 'https://picsum.photos/700' }}
        resizeMode="cover"
        style={styles.cardImage}
      >
      </ImageBackground>
      <Text style={{ fontSize: 24, marginHorizontal: 10, }}>{data?.Name}</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginVertical: 10 }}>
        <Text>Author: {data?.AuthorName}</Text>
        <Text>TotalTime: {data?.TotalTime}</Text>
      </View>

      <Text style={{ marginHorizontal: 10, marginVertical: 10 }}>Description: {data?.Description}</Text>
      <Text style={{ marginHorizontal: 10 }}> Ingredients: </Text>
      <Text style={{ marginHorizontal: 10 }}>
        {data?.RecipeIngredientQuantities.toString().slice(2,-1)}
      </Text>
      <Text style={{ marginHorizontal: 10 }}>{data?.RecipeIngredientParts.toString().slice(2,-1)}</Text>
      <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
        <Button title="Xem chi tiết" onPress={() => { navigation.navigate(RootScreens.DETAILALL as never); }} ></Button>
      </View>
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
    paddingHorizontal:10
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
});
