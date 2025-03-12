
import { i18n, LocalizationKey } from "@/Localization";
import React, { useState, useEffect, } from "react";
import { Alert, View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, TouchableOpacity, useWindowDimensions, } from "react-native";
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

export interface TemplateDetailRecipeProps<T> {
    data: T | undefined;
    isLoading: boolean;
    route: any
}

const widthImage = Dimensions.get('screen').width - 1;


export const TemplateDetailRecipe = <T,>({ data, isLoading, route }: TemplateDetailRecipeProps<T>) => {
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
            if (userData.user.favorite.includes((data as any)?.id)) {
                setColor('red');
            } else {
                setColor('white');
            }
        }, [userData, (data as any).id]);
    }
    const navigation = useNavigation();
    const [modalVisible, setModalVisible] = useState(false);
    const toggleModal = () => {
        setModalVisible(!modalVisible);
    };
    const handlePress = () => {
        navigation.navigate(RootScreens.HOME as never);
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
        if (!timeStr) return null;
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
    return (
        <SafeAreaView style={styles.container}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>
                <Pressable onPress={handlePress} >
                    <FontAwesome name="arrow-left" size={24} />
                </Pressable>
                <Text style={{ fontSize: 18, fontWeight: '600', }}>Details</Text>
                <Pressable onPress={() => setModalVisible(true)} >
                    <SimpleLineIcons name="options-vertical" size={24} />
                </Pressable>
            </View>
            {isLoading ?
                <Spinner style={{ flex: 1 }} />
                :
                <>
                    <ScrollView style={styles.scrollview}>
                        <ImageBackground
                            source={{ uri: (data as any)?.image_url }}
                            resizeMode="cover"
                            style={styles.cardImage}
                        >
                            <View style={{ justifyContent: 'flex-end', flexDirection: 'row', margin: 5 }}>
                                {userData ?
                                    <IconButton names="heart" onPress={() => {
                                        if (userData.user.favorite.includes((data as any)?.id)) {
                                            removeFavoriteRecipe({ id: userData.user._id ?? '', favorite: [(data as any)?.id as never] });
                                            const updatedUserData = {
                                                ...userData,
                                                user: {
                                                    ...userData.user,
                                                    favorite: userData.user.favorite.filter((id: number) => id !== (data as any)?.id),
                                                },
                                            };
                                            setColor('white');
                                            dispatch(setUserData(updatedUserData));
                                            showToast('error', 'Success', 'Thành công - món ăn đã được xóa khỏi danh mục yêu thích');
                                            return;
                                        }
                                        addFavoriteRecipe({ id: userData.user._id ?? '', favorite: [(data as any)?.id as never] });
                                        const updatedUserData = {
                                            ...userData,
                                            user: {
                                                ...userData.user,
                                                favorite: [...userData.user.favorite, (data as any)?.id],
                                            },
                                        };
                                        setColor('red');
                                        dispatch(setUserData(updatedUserData));
                                        showToast('success', 'Success', 'Thành công - món ăn thêm vào danh mục yêu thích');
                                    }} color={color} />
                                    : null}
                            </View>
                        </ImageBackground>
                        <Text style={styles.title}>{(data as any)?.title}</Text>
                        <Text style={styles.textCategories}>{(data as any)?.categories}</Text>
                        {
                            times ? (
                                Object.entries(times).map(([key, value]) => (
                                    <View style={{display: 'flex', flexDirection:'row', gap:10}} key={key}>
                                        <Text >
                                            {key}
                                        </Text>
                                        <Text>
                                            {value as any}
                                        </Text>
                                    </View>
                                  

                                ))

                            ) : (<></>)
                        }
                        <Text style={styles.textCategories}></Text>
                        <View style={{ width: widthImage + 1, height: 1000 }}>
                            <TabView
                                navigationState={{ index, routes }}
                                renderScene={renderScene}
                                onIndexChange={setIndex}
                                initialLayout={{ width: Dimensions.get('window').width }}
                                renderTabBar={renderTabBar}
                            />
                        </View>

                        {/* <Text style={{ marginHorizontal: 10 }}>
              {ingredientPartsList}
              </Text> */}


                    </ScrollView>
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
        marginVertical: 10,
        color: '#698cbf'
    },

});
