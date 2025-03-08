import { LinearGradient } from "expo-linear-gradient";
import { Alert, View, StyleSheet, ImageBackground, Text, Dimensions } from "react-native";
import { Pressable, PressableProps } from "react-native";
import IconButton from "./IconButton";
import { useAddFavoriteRecipeMutation, useRemoveFavoriteRecipeMutation } from "@/Services/users/index";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "@/Store/reducers";
import React, { useState, useEffect } from "react";
import Toast from 'react-native-toast-message';
import { checkImageLink } from "@/Utils";


interface CardRecipeProps extends PressableProps {
    recipeId?: number,
    name?: string,
    link?: string,
}

const widthCard = Dimensions.get('screen').width / 2 - Dimensions.get('screen').width * 0.06;

const CardRecipe: React.FC<CardRecipeProps> = ({ recipeId, name, onPress, link }) => {
    const { userData } = useSelector((state: any) => state.auth);
    link = link ? checkImageLink(link) : 'default_link';
    const [color, setColor] = useState('#D6D9DD');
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
    useEffect(() => {
        if (userData?.user?.favorite.includes(recipeId)) {
            setColor('#FF3B30');
        } else {
            setColor('#D6D9DD');
        }
    }, [userData, recipeId]);
    return (
        !userData ?
            <Pressable onPress={onPress}>
                <View style={styles.container}>
                <ImageBackground
                        source={{ uri: link }}
                        resizeMode="cover"
                        style={styles.cardImage}
                    >
                        <View style={{ flex: 1, justifyContent: 'flex-end', alignItems:'center' }}>
                            <LinearGradient colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 1)']} style={[styles.gradient]}>
                                <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, }}>
                                    <Text style={{ color: 'white', padding: 5,alignItems:'center', }}>
                                    {name}
                                    </Text>
                                </View>
                            </LinearGradient>
                        </View>
                    </ImageBackground>
                </View>
            </Pressable>
        :
            <Pressable onPress={onPress}>
                <View style={styles.container}>
                    <ImageBackground
                        source={{ uri: link }}
                        resizeMode="cover"
                        style={styles.cardImage}
                    >
                        <View style={{justifyContent:'flex-end', flexDirection:'row', margin:5}}>
                            <IconButton names="heart" widthButton={35} widthIcon={18} colorRadient={['#fff','#fff']} onPress={() => {
                                if (userData.user.favorite.includes(recipeId)) {
                                    removeFavoriteRecipe({ id: userData.user._id ?? '', favorite: [recipeId as never] });
                                    const updatedUserData = {
                                        ...userData,
                                        user: {
                                            ...userData.user,
                                            favorite: userData.user.favorite.filter((id: number) => id !== recipeId),
                                        },
                                    };
                                    setColor('#D6D9DD');
                                    dispatch(setUserData(updatedUserData));
                                    showToast('error', 'Success', 'Recipe removed from your favorites');
                                    return;
                                }
                                addFavoriteRecipe({ id: userData.user._id ?? '', favorite: [recipeId as never] });
                                const updatedUserData = {
                                    ...userData,
                                    user: {
                                        ...userData.user,
                                        favorite: [...userData.user.favorite, recipeId],
                                    },
                                };
                                setColor('#FF3B30');
                                dispatch(setUserData(updatedUserData));
                                showToast('success', 'Success', 'Recipe added to the favorites list');
                            }} color={color}/>
                        </View>
                        <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
                            <LinearGradient colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 1)']} style={[styles.gradient]}>
                                <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, }}>
                                    <Text style={{ color: 'white', padding: 5, alignItems: 'center', }}>
                                        {name}
                                    </Text>
                                </View>
                            </LinearGradient>
                        </View>
                    </ImageBackground>
                </View>
            </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        margin: 5
    },
    cardImage: {
        height: 200,
        width: widthCard,
        borderRadius: 10,
        overflow: 'hidden',

    },
    gradient: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 60,
        width: 190
    },
})

export default CardRecipe;