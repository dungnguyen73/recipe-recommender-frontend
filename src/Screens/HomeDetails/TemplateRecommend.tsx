
import { i18n, LocalizationKey } from "@/Localization";
import React, { useState, useEffect, } from "react";
import { Alert, View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, TouchableOpacity, useWindowDimensions, FlatList } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Icon, Box, } from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconButton } from "@/Components";
import { FontAwesome } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
import { ScrollView } from 'react-native';
import { useAddFavoriteRecipeMutation, useRemoveFavoriteRecipeMutation } from "@/Services/users/index";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "@/Store/reducers";
import Toast from 'react-native-toast-message';
import { TabView, SceneMap } from 'react-native-tab-view';
import { OverViewRoute, IngredientsRoute, InstructionsRoute } from "./TabViewRecipe";
import { TabBar } from 'react-native-tab-view';
import { flexbox } from "native-base/lib/typescript/theme/styled-system";
import { RecommendRecipe } from "@/Types";
import { useTypedSelector } from "@/Store";


export interface TemplateDetailRecipeProps<T> {
    data: RecommendRecipe | undefined;
    isLoading: boolean;
    route: any
}

const widthImage = Dimensions.get('screen').width - 1;


export const TemplateDetailRecipe = <T,>({ data, isLoading, route }: TemplateDetailRecipeProps<T>) => {
    const { userData } = useSelector((state: any) => state.auth);
    const recipeId = useTypedSelector(state => {
        return state.home.recipeId
    })
    const dispatch = useDispatch();
    const [addFavoriteRecipe] = useAddFavoriteRecipeMutation();
    const [removeFavoriteRecipe] = useRemoveFavoriteRecipeMutation();
    const token = useSelector((state: any) => state.auth.token);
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
            if (userData.user.favorite.includes(data?.id)) {
                setColor('red');
            } else {
                setColor('white');
            }
        }, [userData, data?.id]);
    }
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);
    const toggleModal = () => {
        setModalVisible(!modalVisible);
    };
    const handlePress = () => {
        navigation.goBack();
    }
    // render ScreenView
    const [index, setIndex] = React.useState(0);
    const layout = useWindowDimensions();
    const renderScene = ({ route }: { route: { key: string } }) => {
        switch (route.key) {
            case "overview":
                return <OverViewRoute data={(data as any)} isLoading={isLoading} route={route} />;
            case "ingredients":
                return <IngredientsRoute data={(data as any)} isLoading={isLoading} route={route} />;
            case "instructions":
                return <InstructionsRoute data={(data as any)} isLoading={isLoading} route={route} />;
            default:
                return null;
        }
    };
    const renderTabBar = (props: any) => (
        <TabBar
            {...props}
            activeColor="#2CB753"
            inactiveColor="#000"
            indicatorStyle={{ backgroundColor: '#2CB753' }}
            style={{ backgroundColor: 'transparent' }}
        />
    );

    const routes = [
        { key: 'overview', title: 'Overview' },
        { key: 'ingredients', title: 'Ingredients' },
        { key: 'instructions', title: 'Instructions' },
    ];
    // Parse cook_times string
    const parseCookTime = (timeStr: string) => {
        if (!timeStr) return {};
        try {
            const validJson = timeStr.replace(/'/g, '"');
            return JSON.parse(validJson);
        }
        catch (error) {
            console.log("Erroe parsing cook_times", error);
            return null;
        }
    }
    const times = parseCookTime((data as any)?.cook_times);
    const formattedTimes = Object.entries(times).reduce((acc, [key, value]) => {
        // format 1 - caps lock first character
        let newKey = key.replace(/_time$/, "").replace(/^\w/, (c) => c.toUpperCase());

        // format 2 - keep First word
        if (key.includes("Time")) {
            newKey = key.split(" ")[0];
        }

        if (typeof value === "string") {
            acc[newKey] = value;
        }
        return acc;
    }, {} as Record<string, string>);
    const totalTime = formattedTimes?.Total;
    const remainingTimes = Object.fromEntries(
        Object.entries(formattedTimes).filter(([key]) => key !== "Total")
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>
                <Pressable onPress={handlePress} >
                    <FontAwesome name="arrow-left" size={24} />
                </Pressable>
                <Text style={{ fontSize: 18, fontWeight: '600', }}>Details</Text>
                <Pressable onPress={() => navigation.navigate(RootScreens.HOME as never)} >
                    <FontAwesome name="home" size={24} />
                </Pressable>
            </View>
            {isLoading ?
                <Spinner style={{ flex: 1 }} />
                :
                <>
                    <FlatList style={styles.scrollview}

                        ListHeaderComponent={
                            <>
                                <ImageBackground
                                    source={{ uri: (data as any)?.image_url }}
                                    resizeMode="cover"
                                    style={styles.cardImage}
                                >
                                </ImageBackground>
                                <Text style={styles.title}>{(data as any)?.title}</Text>
                                <Text style={styles.textCategories}>{(data as any)?.categories} / {totalTime}</Text>
                                {
                                    remainingTimes && (
                                        <FlatList
                                            data={Object.entries(remainingTimes)} // Convert object to array
                                            keyExtractor={([key]) => key}
                                            numColumns={3} // Adjust columns if needed
                                            columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 10 }} // Ensures items are spaced evenly
                                            renderItem={({ item }) => {
                                                const [key, value] = item;
                                                return (
                                                    <View style={{
                                                        padding: 6,
                                                        backgroundColor: '#2CB753',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        flex: 1,
                                                    }}>
                                                        <View>
                                                            <Text style={styles.textTime}>
                                                                {key}
                                                            </Text>
                                                            <Text style={[styles.textTime, { fontWeight: '500' }]}>
                                                                {value as any}
                                                            </Text>
                                                        </View>
                                                    </View>
                                                );
                                            }}
                                        />
                                    )
                                }
                                {userData ? (() => {
                                    const isFavorite = userData.user.favorite.includes(recipeId);

                                    return (
                                        <Pressable
                                            style={{ marginHorizontal: '5%', marginTop: '7%', marginBottom: '5%' }}
                                            onPress={() => {
                                                const updatedFavorites = isFavorite
                                                    ? userData.user.favorite.filter((id: string) => id !== recipeId)
                                                    : [...userData.user.favorite, recipeId];

                                                const updatedUserData = {
                                                    ...userData,
                                                    user: {
                                                        ...userData.user,
                                                        favorite: updatedFavorites,
                                                    },
                                                };

                                                const action = isFavorite ? removeFavoriteRecipe : addFavoriteRecipe;
                                                const toastType = isFavorite ? 'error' : 'success';
                                                const toastMessage = isFavorite
                                                    ? 'Recipe removed from your favorites'
                                                    : 'Recipe added to the favorites list';

                                                action({ id: userData.user._id ?? '', favorite: [recipeId as never], token });
                                                setColor(isFavorite ? '#D6D9DD' : '#FF3B30');
                                                dispatch(setUserData(updatedUserData));
                                                showToast(toastType, 'Success', toastMessage);
                                            }}
                                        >
                                            <View
                                                style={{
                                                    flexDirection: 'row',
                                                    justifyContent: 'flex-start',
                                                    marginVertical: 0,
                                                    alignItems: 'center',
                                                }}
                                            >
                                                <FontAwesome
                                                    name="heart"
                                                    size={24}
                                                    style={{ color: isFavorite ? 'red' : 'gray' }}
                                                />
                                                <Text
                                                    style={{
                                                        marginLeft: '5%',
                                                        alignItems: 'center',
                                                        color: isFavorite ? 'red' : 'gray',
                                                        fontWeight: '600',
                                                    }}
                                                >
                                                    {isFavorite ? " Saved to Favorite List " : "Add to Favorite List"}
                                                </Text>
                                            </View>
                                        </Pressable>
                                    );
                                })() : null}


                                <View style={{ width: widthImage + 1, height: 1000 }}>
                                    <TabView
                                        navigationState={{ index, routes }}
                                        renderScene={renderScene}
                                        onIndexChange={setIndex}
                                        initialLayout={{ width: Dimensions.get('window').width }}
                                        renderTabBar={renderTabBar}
                                    />
                                </View>

                            </>
                        }
                        data={[]}
                        renderItem={() => null}

                    />
                    <Toast />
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
    scrollview: {

    },
    title: {
        fontSize: 24,
        margin: 10,
        alignSelf: 'center'
    },
    textCategories: {
        textAlign: 'center',
        marginBottom: 20,
        color: '#698cbf',

    },
    textTime: {
        color: '#fff', fontSize: 14,
    }

});
