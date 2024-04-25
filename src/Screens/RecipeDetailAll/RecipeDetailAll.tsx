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
