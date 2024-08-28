import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Icon, Box, Button, Input } from "native-base";
import { Recipe, } from "@/Services";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconButton } from "@/Components";
import { FontAwesome } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
import { CardRecipe } from "@/Components";
import { useDispatch } from "react-redux";
import { setSearchKey, setRecipe } from "@/Store/reducers";
import { useTypedSelector } from "@/Store";
import { MaterialIcons } from "@expo/vector-icons";
import { AntDesign } from '@expo/vector-icons';
export interface SearchInputProp {
    data: Recipe | any;
    isLoading: boolean;
}

export const SearchInput = (props: SearchInputProp) => {
    const { data, isLoading } = props;
    const dispatch = useDispatch()
    const navigation = useNavigation();
    const handlePress = () => {
        navigation.navigate(RootScreens.HOME as never);
    }
    const searchkey = useTypedSelector(state => {
        return state.home.searchKey
    })

  


    return (
        <SafeAreaView style={styles.container}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>

                <Pressable onPress={() =>{
                    navigation.navigate(RootScreens.HOME as never)
                }}>
                    <AntDesign  name="left" size={24} style={{marginVertical: 10}}/>
                </Pressable>
                <Input w={{ base: "85%", md: "100%" }} size="2xl" InputLeftElement={<Icon as={<MaterialIcons name="search" />} size={5} ml="2" color="muted.400" />
                }
                // onChangeText={setSearchQuery}
                />
            </View>
            <View style={styles.recommedRecipe}>
                <FlatList data={data} keyExtractor={item => item.RecipeJId.toString()} numColumns={2} renderItem={({ item }) => (
                    <CardRecipe
                        onPress={() => {
                            dispatch(setRecipe({ recipeId: item?.RecipeId }));
                            navigation.navigate(RootScreens.DETAIL as never);
                        }
                        }
                        id={item.RecipeId}
                        name={item.Name}
                        link={item.Images}
                    />
                )} />
            </View>
        </SafeAreaView>

    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    recommedRecipe: {
        marginHorizontal: '5%',
        marginVertical: 25
    }
})