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
import { View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Icon, Box,Button } from "native-base";
import { Recipe, } from "@/Services";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconButton } from "@/Components";
import { FontAwesome } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';

export interface IRecipeDetailAll {
  data: Recipe | undefined;
  isLoading: boolean;
  route: any,
}
const widthImage = Dimensions.get('screen').width - 1;
type ItemData ={
    id: string;
    content: string | undefined
}

export const RecipeDetailAll = (props: IRecipeDetailAll) => {
  const navigation = useNavigation();
  const [selectedButton, setSelectedButton] = useState<string | null>(null);
  const handlePress = () => {
      navigation.navigate(RootScreens.DETAIL as never);
  }
  const handleButtonPress = (buttonName: string) => {
    setSelectedButton(buttonName);
  };
  const { data, isLoading, route } = props;
  console.log(route.params);
  // console.log(data);
  const DATA :ItemData[] =[
    {
        id: '1',
        content:data?.RecipeIngredientParts
    },
    {
        id: '2',
        content:data?.RecipeInstructions
    },
]
  return (
    <View style={styles.container}>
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
     
      <ImageBackground
        source={{ uri: 'https://picsum.photos/700' }}
        resizeMode="cover"
        style={styles.cardImage}
      >
         <View style={{flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal:10, marginVertical:40}}>
        <IconButton names="arrow-left"  onPress={handlePress}></IconButton>
        <IconButton names="heart"></IconButton>
      </View>
      </ImageBackground>
      <Text style={{fontSize:24, marginHorizontal:10, justifyContent:'center'}}>{data?.Name}</Text>
      <View style={styles.buttonContainer}>
      <Pressable onPress={() => handleButtonPress('ingredient')} style={styles.button} ><Text>Nguyên liệu </Text></Pressable>
      <Pressable onPress={() => handleButtonPress('instruction')} style={styles.button} ><Text>Hướng dẫn </Text></Pressable>
      </View>
     <FlatList data={DATA} keyExtractor={item => item.id.toString()} renderItem={({item}) => selectedButton === 'ingredient' && item.id === '1' ?(
        <>
        <Text key={item.id}>{item.content}</Text>
        </>
     ): selectedButton === 'instruction' && item.id === '2' ? (
        <Text key={item.id}>{item.content}</Text>
      ):null}/>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    //justifyContent: "center",
  },
  cardImage: {
    height: 220,
    width: widthImage,
    overflow: 'hidden',
   // marginVertical:10
  },
  buttonContainer:{
    width: 210, 
    height: 50,
    backgroundColor: '#008000',
    padding:5,
    flexDirection :'row',
    justifyContent:'center',
    marginVertical:10,
    borderRadius: 20
  },
  button:{
    justifyContent:'center',
    backgroundColor:'#fff',
    margin:2,
    borderRadius:20,
    paddingHorizontal:10
  }
});
