import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, Touchable, TouchableOpacity, Pressable } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Button, InputRightAddon, InputGroup, Box } from "native-base";
import { Recipe } from "@/Services";
import { RootScreens } from "..";
import { isEmbeddedLaunch } from "expo-updates";
// import { StackNavigationProp } from '@react-navigation/stack';
// import { RootStackParamList } from 'path-to-your-root-stack-param-list';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from "@/Navigation";
import { setUser } from "@/Store/reducers";
import { SafeAreaView } from "react-native-safe-area-context";
import { Input, Stack, Icon } from "native-base";
import { MaterialIcons } from "@expo/vector-icons";
import { Card } from 'react-native-paper';
import { CardRecipe } from "@/Components";
import { useDispatch } from "react-redux";
export interface IHomeProps {
  data: Recipe | any;
  isLoading: boolean;
}
// type Recipes = {
//   _id: string,
//   AuthorName: string,
//   RecipeId: number,
//   RecipeCategory: string
// }
type HomeScreenNavigationProp = NavigationProp<RootStackParamList>;


export const Home = (props: IHomeProps) => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { data, isLoading } = props;
  const dispatch = useDispatch()
  //console.log(data);
  // const [redata, setRedata] = useState<Recipes[]>([])
  // const getData = async () => {
  //   try {
  //     const reponse = await
  //       fetch('http://localhost:3000/recipes');
  //     // fetch('https://recipelens-backend.vercel.app/users');
  //     const json = await reponse.json();
  //     setRedata(json)
  //     //console.log(json)
  //   }
  //   catch (error) {
  //     console.log(error)
  //   }
  // }
  // useEffect(() => {
  //   getData();
  // }, []);


  return (
    <SafeAreaView style={styles.container}>


      <Text style={{ marginLeft: '5%' }}>Recipes chào bạn</Text>
      <Text style={{ marginLeft: '5%', fontSize: 24, marginVertical: 10 }}>Hôm nay bạn muốn {'\n'} nấu món gì?</Text>



      {/* <Stack alignItems="center">
     <InputGroup>
     <Input w={{base: "70%", md: "100%"}} placeholder="search" />
     
      <Button >Hi</Button>
     </InputGroup>
     </Stack> */}
      <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        <Box alignItems="center" style={styles.inputContainer}>
          <Input w={{ base: "75%", md: "100%" }} size="2xl" InputLeftElement={<Icon as={<MaterialIcons name="search" />} size={5} ml="2" color="muted.400" />} />
          {/* <InputRightAddon children={""}  style={{marginLeft: 20}}/> */}
          <Button style={{ marginLeft: 20 }}>Hi</Button>
        </Box>
        <Box style={styles.catalogContainer}>
          <Text style={{ marginRight: '40%', fontSize: 20 }}>Danh mục món ăn</Text>
          <Text>Xem thêm</Text>
        </Box>

        <Box style={styles.catalogContainer}>
          <Text style={{ marginRight: '40%', fontSize: 20 }}>Có thể bạn thích</Text>
          <Text >Xem thêm</Text>
        </Box>


        <FlatList data={data} keyExtractor={item => item.RecipeId.toString()} numColumns={2} renderItem={({ item }) => (
          //    <TouchableOpacity
          //    key={item.RecipeId}
          //    onPress={() => {
          //      navigation.navigate(RootScreens.DETAIL,{authorId: item?.RecipeId});
          //      //console.log(item._id);
          //      setUser(item._id)
          //    }}
          //  >
          //       <Text >
          //         {item.AuthorName}
          //       </Text>
          //     </TouchableOpacity>
          // <Pressable onPress={() => navigation.navigate(RootScreens.MAIN as never)}>
          //   <Card style={{ width: 180, margin: 5 }}>
          //     <Card.Cover source={{ uri: 'https://picsum.photos/700' }} />
          //     <View style={styles.titleContainer}>
          //       <Card.Title title={item.Name} titleStyle={{ color: "#f00" }} />
          //     </View>
          //   </Card>
          // </Pressable>
          <CardRecipe
            onPress={() => {
               //navigation.navigate(RootScreens.MAIN as never);
              console.log(222,item?.RecipeId);
               dispatch(setUser({userId: item?.RecipeId}));
              navigation.navigate(RootScreens.DETAIL,{authorId: item?.RecipeId});
              
            }
            }

            name={item.Name} 
           //  link={item.Images.toString().slice(0,-1)}
            link="https://picsum.photos/700"
            />


        )} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    // alignItems: "center",
    // justifyContent: "center",
  },
  inputContainer: {
    flexDirection: 'row',
    marginVertical: 10
  },
  titleContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Add a background to make the title more readable
    padding: 10, // Adjust as needed
    borderRadius: 10,
  },
  catalogContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    paddingHorizontal:5

  }
});
