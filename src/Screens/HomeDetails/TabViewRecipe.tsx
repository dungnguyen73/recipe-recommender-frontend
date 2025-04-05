import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView, TextInput } from "react-native";
import { RecommendRecipe } from "@/Types";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Divider } from "react-native-paper";
import { ScrollView } from "native-base";
import { Rating, AirbnbRating } from 'react-native-ratings';
import { useDispatch, useSelector } from "react-redux";

export interface IHomeDetails {
    data: RecommendRecipe | undefined;
    isLoading: boolean;
    route: any;
}
interface History {
    userId: string;
    recipeId: number | undefined;
    rating: number;
    favorite: number;
    view: number;
    click: number;
}

//  Parse the nutrition string
const parseNutrition = (nutritionStr: string | undefined) => {
    if (!nutritionStr) return null;
    try {
        const validJson = nutritionStr.replace(/'/g, '"');
        return JSON.parse(validJson);
    } catch (error) {
        console.error("Error parsing nutrition:", error);
        return null;
    }
};

export const OverViewRoute = (props: IHomeDetails) => {
    const { data, isLoading } = props;
    // Parse the nutrition string
    const nutrition = parseNutrition(data?.nutrition);
    const { userData } = useSelector((state: any) => state.auth);
    // history

    
    const [history, setHistory] = useState<History>({
        userId: "",
        recipeId: undefined,
        rating: 0,
        favorite: 0,
        view: 0,
        click: 0
    });
    // Avoid underfined recipeId
    if (userData){
    useEffect(() => {
        if (data?.RecipeId && history.recipeId === undefined) {
            setHistory((prevHistory) => ({
                ...prevHistory,
                recipeId: data?.RecipeId,
                userId: userData.user._id,
            }));
        }
    }, [data]);

    useEffect(() => {
        if (!userData || !userData.user) return;
        const isFavorite = userData?.user?.favorite?.includes(data?.RecipeId)?? false;
        setHistory((prevHistory) => ({
            ...prevHistory,
            click: prevHistory.click + 1,
            view: prevHistory.view + 1,
            favorite: isFavorite ? 1 : prevHistory.favorite,
        }));
    }, [userData, data]);
}

    const [rating, setRating] = useState(0);
    const ratingCompleted = (ratingValue: number) => {
        console.log("User Rating: ", ratingValue);
        setHistory((prevHistory) => ({
            ...prevHistory,
            rating: ratingValue
        }));
    };
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fff", margin: 10, padding: 10 }}>
            <Text style={{ marginVertical: 10 , marginBottom:20,}} > {"\t"}{data?.description}</Text>
            <Text>
                <FontAwesome5 name="user-edit" size={20} color="gray" /> Author: 
                <Text style={{ fontWeight: 'bold', }}>{" "} {data?.author ? data?.author.toUpperCase() : " No author!"}</Text>
            </Text>
            <Divider style={{ marginVertical: 10 }} />
            <Text>
                <FontAwesome name="star" size={20} color="orange" /> Ratings: {data?.rating === 0 ? 'no rating!' :data?.rating }
            </Text>
            <Divider style={{ marginVertical: 10 }} />
            <Text>
                <Ionicons name="nutrition-sharp" size={20} color="green" /> Nutritions
            </Text>

            {nutrition ? (
                Object.entries(nutrition).map(([key, value]) => (
                    <View
                        key={key}
                        style={{
                            flexDirection: "row",
                            paddingVertical: 5,
                            marginTop: 15
                        }}
                    >
                        <View style={{ flex: 1, justifyContent: "center", backgroundColor: '#e0f7fa' }}>
                            <Text style={{ marginLeft: 10, color: 'black' }}>{key}</Text>
                        </View>
                        <View style={{ flex: 1, alignItems: "flex-end", justifyContent: "center", backgroundColor: '#ffe0b2' }}>
                            <Text style={{ marginRight: 10, color: 'black' }}>{value as any}</Text>
                        </View>
                    </View>
                ))
            ) : (
                <Text>No nutrition information available.</Text>
            )}
             { userData ?
            <View style={{ marginVertical: 20 }}>
                <Text style={{ fontSize: 18, fontWeight: '600' }}> Ratings & Comments</Text>
               
                    <Rating
                    showRating
                    onFinishRating={ratingCompleted}
                    style={{ paddingVertical: 10 }}
                    startingValue={rating}
                />
                
                <Text style={{ fontSize: 16, fontWeight: '500', marginVertical:10 }}> Comments</Text>
                <TextInput
                    multiline={true}
                    numberOfLines={3}
                    placeholder="Type your comment ......"
                    style={{
                        minHeight: 50,
                        textAlignVertical: 'top',
                        borderWidth:0.2,
                    
                    }}
                />

            </View>
            :
            <></>

            }
        </SafeAreaView>
    );
};

export const IngredientsRoute = (props: IHomeDetails) => {
    const { data, isLoading } = props;
    if (isLoading) {
        return <Text>Loading ingredients...</Text>;
    }

    if (!data || !data.ingredients) {
        return <Text>No ingredients available.</Text>;
    }
    const values = data?.ingredients?.split(",").map((item) => item.trim());
    return (
        <View style={{ flex: 1, }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 20, margin: 10 }}>
                <Text style={{ fontSize: 18, fontWeight: '500' }}>Ingredients</Text>
                <Text>Serving size: {data?.serving_size}</Text>
            </View>
            <View>
                {values?.map((value, index) => (
                    <Text key={index} style={{ margin: 15 }}>{value}</Text>
                ))}
            </View>
        </View>
    );
}

export const InstructionsRoute = (props: IHomeDetails) => {
    const { data, isLoading } = props;
    const values = data?.instruction?.split(".,").map((item) => item.trim());
    return (
        <ScrollView style={{ marginBottom: '10%' }}>
            <View style={{ flex: 1, margin: '5%' }}>

                {values?.map((value, index) => (
                    <View key={index}>
                        <Text style={{ fontSize: 16, fontWeight: '600', marginTop: 10, marginBottom: 5 }}>Step {index + 1}</Text>
                        <Text >{value}</Text>
                    </View>
                ))}

            </View>
        </ScrollView>
    );
}