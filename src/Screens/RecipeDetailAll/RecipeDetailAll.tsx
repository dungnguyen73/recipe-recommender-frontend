import { i18n, LocalizationKey } from "@/Localization";
import React, { useState , useEffect } from "react";
import { Alert, View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Icon, Box,Button } from "native-base";

import { SafeAreaView } from "react-native-safe-area-context";
import { IconButton } from "@/Components";
import { FontAwesome } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
import { Animated, Easing } from 'react-native';

import { useAddFavoriteRecipeMutation, useRemoveFavoriteRecipeMutation } from "@/Services/users/index";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "@/Store/reducers";
import Toast from 'react-native-toast-message';
import { Recipe } from "@/Types";
import { checkImageLink } from "@/Utils";

export interface IRecipeDetailAll {
  data: Recipe | undefined;
  isLoading: boolean;
  route: any,
}
const widthImage = Dimensions.get('screen').width - 1;
type ItemData ={
    id: string;
    content: string[] | undefined
}

export const RecipeDetailAll = (props: IRecipeDetailAll) => {
  const { data, isLoading, route } = props;
  const { userData } = useSelector((state: any) => state.auth);

  const dispatch = useDispatch();
  const [addFavoriteRecipe] = useAddFavoriteRecipeMutation();
  const [removeFavoriteRecipe] = useRemoveFavoriteRecipeMutation();
  const [color, setColor] = useState('white');
  useEffect(() => {
    if (userData?.user?.favorite.includes(data?.RecipeId)) {
        setColor('red');
    } else {
        setColor('white');
    }
  }, [userData, data?.RecipeId]);
  const showToast = (type1: string, text1: string, text2: string) => {
    Toast.show({
      type: type1,
      text1: text1,
      text2: text2
    });
  }
  let image = "https://picsum.photos/700";
  if (data != undefined) {
    image = checkImageLink(data.image_url);
  }

  const navigation = useNavigation();
  const [selectedButton, setSelectedButton] = useState<string | null>(null);
  const [animation] = useState(new Animated.Value(1));
  const handlePress = () => {
      navigation.navigate(RootScreens.DETAIL as never);
  }
  const handleButtonPress = (buttonName: string) => {
    setSelectedButton(buttonName);
  };
  const animateButton = () => {
    Animated.sequence([
      Animated.timing(animation, {
        toValue: 0.8,
        duration: 100,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.timing(animation, {
        toValue: 1,
        duration: 100,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]).start();
  };
  const animatedStyle = {
    transform: [{ scale: animation }],
  };

  const DATA :ItemData[] =[
    {
        id: '1',
        content: (data?.RecipeIngredientParts ?? "")
            .toString()
            .slice(3, -2)
            .split('", "')
    },
    {
        id: '2',
        content: (data?.RecipeIngredientParts ?? "")
            .toString()
            .slice(3, -2)
            .split('", "')
    },
]
  return (
    <View style={styles.container}>     
      <ImageBackground
        source={{ uri: image }}
        resizeMode="cover"
        style={styles.cardImage}
      >
        <View style={{flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal:10, marginVertical:40}}>
        <IconButton names="arrow-left"  onPress={handlePress}></IconButton>
        {userData ?
          <IconButton names="heart" onPress={() => {
            if (userData.user.favorite.includes(data?.RecipeId)) {
              removeFavoriteRecipe({
                id: userData.user._id ?? '',
                favorite: [data?.RecipeId ?? 0],
                token: ""
              });
              const updatedUserData = {
                ...userData,
                user: {
                    ...userData.user,
                    favorite: [...userData.user.favorite, data?.RecipeId],
                },
              };
              setColor('white');
              showToast('error', 'Success', 'Thành công - món ăn đã được xóa khỏi danh mục yêu thích');
              return;
            }
            addFavoriteRecipe({
              id: userData.user._id ?? '',
              favorite: [data?.RecipeId ?? 0]  ,
              token: ''
            });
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
          : null
        }
      </View>
      </ImageBackground>
      <Text style={{fontSize:24, marginHorizontal:10, justifyContent:'center'}}>{data?.title}</Text>
      <View style={styles.buttonContainer}>
        <Animated.View 
          style={[styles.animatedButton, selectedButton === 'ingredient' && styles.activeButton, animatedStyle]}
        >
          <Pressable onPress={() => handleButtonPress('ingredient')} style={styles.button} >
            <Text>Nguyên liệu</Text>
          </Pressable>
        </Animated.View>
        <Animated.View 
          style={[styles.animatedButton, selectedButton === 'instruction' && styles.activeButton, animatedStyle]}
        >
          <Pressable onPress={() => handleButtonPress('instruction')} style={styles.button} >
            <Text>Hướng dẫn</Text>
          </Pressable>
        </Animated.View>
      </View>

      <FlatList data={DATA}
        keyExtractor={item => item.id.toString()} 
        renderItem={({item}) => selectedButton === 'ingredient' && item.id === '1' ?(
        <>
        {item.content?.map((ingredient, index) => (
          <Text key={index} style={styles.ingredientText}>{ingredient}</Text>
        ))}
        </>
      ): selectedButton === 'instruction' && item.id === '2' ? (
        <>
        {item.content?.map((instruction, index) => (
          <Text key={index} style={styles.instructionText}>{instruction}</Text>
          // <Text key={item.id}>{item.content}</Text>
        ))}
        </>
      ):null}/>
      <Toast/>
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
  // buttonContainer:{
  //   width: '80%', 
  //   height: 50,
  //   backgroundColor: '#008000',
  //   padding:5,
  //   flexDirection :'row',
  //   justifyContent: "space-evenly",
  //   marginVertical:10,
  //   borderRadius: 20
  // },
  // button:{
  //   justifyContent:'center',
  //   backgroundColor:'#fff',
  //   margin:2,
  //   borderRadius:20,
  //   paddingHorizontal:10
  // },
  ingredientText: {
    fontSize: 16,
    lineHeight: 24,
    marginVertical: 8,
  },
  instructionText: {
    fontSize: 16,
    lineHeight: 24,
    marginVertical: 8,
    marginLeft: 12
  },
  buttonContainer: {
    width: '80%', 
    height: 50,
    backgroundColor: '#008000',
    padding: 5,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 10,
    borderRadius: 20,
  },
  button: {
    justifyContent: 'center',
    // backgroundColor: '#fff',
    margin: 2,
    borderRadius: 20,
    paddingHorizontal: 10,
  },
  animatedButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 5,
  },
});

