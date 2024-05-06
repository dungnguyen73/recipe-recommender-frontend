import { LinearGradient } from "expo-linear-gradient";
import { Alert, View, StyleSheet, ImageBackground, Text, Dimensions } from "react-native";
import { Pressable, PressableProps } from "react-native";
import { checkImageLink } from "@/Services/recipe/index"
import IconButton from "./IconButton";
import { useAddFavoriteRecipeMutation } from "@/Services/users/index";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "@/Store/reducers";
import React, { useState, useEffect } from "react";

interface CardRecipeProps extends PressableProps {
    recipeId?: number,
    name?: string,
    link?: string,
}

const widthCard = Dimensions.get('screen').width / 2 - Dimensions.get('screen').width * 0.06;

const CardRecipe: React.FC<CardRecipeProps> = ({ recipeId, name, onPress, link }) => {
    const { userData } = useSelector((state: any) => state.auth);
    link = link ? checkImageLink(link) : 'default_link';
    if (userData) {
        const dispatch = useDispatch();
        const [addFavoriteRecipe] = useAddFavoriteRecipeMutation();
        const [color, setColor] = useState('white');

        useEffect(() => {
            if (userData.user.favorite.includes(recipeId)) {
                setColor('red');
            } else {
                setColor('white');
            }
        }, [userData, recipeId]);

        return (
            <Pressable onPress={onPress}>
                <View style={styles.container}>
                    <ImageBackground
                        source={{ uri: link }}
                        resizeMode="cover"
                        style={styles.cardImage}
                    >
                        <View style={{justifyContent:'flex-end', flexDirection:'row', margin:5}}>
                            <IconButton names="heart" onPress={() => {
                                addFavoriteRecipe({ id: userData.user._id ?? '', favorite: [recipeId as never] });
                                if (userData.user.favorite.includes(recipeId)) {
                                    setColor('red');
                                    Alert.alert("Thông báo", "Món ăn đã có trong danh sách yêu thích");
                                    return;
                                }
                                const updatedUserData = {
                                    ...userData,
                                    user: {
                                        ...userData.user,
                                        favorite: [...userData.user.favorite, recipeId],
                                    },
                                };
                                setColor('red');
                                dispatch(setUserData(updatedUserData));
                                Alert.alert("Thông báo", "Món ăn đã được thêm vào danh sách yêu thích");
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
    } else {
        return (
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
        )
    }
}

const styles = StyleSheet.create({
    container: {
        margin: 2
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