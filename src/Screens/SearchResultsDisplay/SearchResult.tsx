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
import { CardRecipe } from "@/Components";
import { useDispatch } from "react-redux";
import { setRecipe } from "@/Store/reducers";
import { useTypedSelector } from "@/Store";

export interface SearchResultProp {
    data: Recipe | any;
    isLoading: boolean;
}

export const SearchResult = (props: SearchResultProp) => {
    const { data, isLoading } = props;
    const dispatch = useDispatch()
    const navigation = useNavigation();
    const handlePress = () => {
        navigation.navigate(RootScreens.HOME as never);
      }
      const searchkey = useTypedSelector(state =>{
        return state.home.searchKey
    })
    return (
    <SafeAreaView style={styles.container}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>
          <Pressable onPress={handlePress} >
            <FontAwesome name="arrow-left" size={24} />
          </Pressable>
          <Text style={{ fontSize: 18, fontWeight: '600', }}> {!searchkey ?"Có thể bạn thích"  : searchkey}</Text>
          <Pressable  >
            <SimpleLineIcons name="options-vertical" size={24} />
          </Pressable>
        </View>      
        { isLoading ?
          <Spinner style={{ flex: 1, alignItems: "center", justifyContent: "center" }}/>
        :
          <View style={styles.recommedRecipe}>
            <FlatList data={data} keyExtractor={item => item.RecipeId.toString()} numColumns={2} renderItem={({ item }) => (
              <CardRecipe
                onPress={() => {
                  dispatch(setRecipe({ recipeId: item?.RecipeId }));
                  navigation.navigate(RootScreens.DETAIL as never);
                }
                }
                recipeId={item.RecipeId}
                name={item.Name}
                link={item.Images}
              />
            )} />
          </View>
        }
    </SafeAreaView>

    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
      },
      recommedRecipe:{
        marginHorizontal: '5%',
    marginVertical: 25
      }
})