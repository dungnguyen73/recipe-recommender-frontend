import React from "react";
import { View, Text, SafeAreaView } from "react-native";
import { RecommendRecipe } from "@/types";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Divider } from "react-native-paper";
import { ScrollView } from "native-base";
export interface IHomeDetails {
    data: RecommendRecipe | undefined;
    isLoading: boolean;
    route: any;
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

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "#fff", margin: 10, padding: 10 }}>
            <Text>
                <FontAwesome5 name="user-edit" size={20} color="gray" /> Author:
            </Text>
            <Divider style={{ marginVertical: 10 }} />
            <Text>
                <FontAwesome name="star" size={20} color="orange" /> Ratings:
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
                    <View>
                        <Text style={{ fontSize: 16, fontWeight: '600', marginTop: 10, marginBottom: 5 }}>Step {index + 1}</Text>
                        <Text key={index}>{value}</Text>
                    </View>
                ))}

            </View>
        </ScrollView>
    );
}