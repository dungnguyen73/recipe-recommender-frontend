import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Pressable, Image, Dimensions, TextInput, FlatList, TouchableOpacity } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { IngredientsList, User } from "@/Types";
import { IconButton } from "@/Components";
import { RootScreens } from "@/Screens";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";
import { useAutocompleteIngredientSearchQuery } from "@/Services";
import Checkbox from 'expo-checkbox';
import { setIngredients } from "@/Store/reducers";
import { useDispatch } from "react-redux";
import { useTypedSelector } from "@/Store";


const { width } = Dimensions.get("window");
export interface IInsertIngredientsProps {
    data: User | undefined;
    isLoading: boolean;
}

export const InsertIngredients = (props: IInsertIngredientsProps) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const handlePress = () => {
        navigation.navigate(RootScreens.HOME as never);
    };
    const [query, setQuery] = useState("");
    const { data: suggestions, isFetching } = useAutocompleteIngredientSearchQuery(
        { query },
        { skip: query.length < 2 }
    );
    const [isCheckedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});

    const toggleCheckbox = (item: IngredientsList) => {
        const itemName = item.name.replace(/ /g, "_");
        setCheckedItems((prev) => ({
            ...prev,
            [itemName]: prev[itemName] ?? false ? false : true, // Toggle checkbox state
        }));
        // Store ingredients
        dispatch(setIngredients({ ingredientId: itemName }))
    };
    const removeIngredient = (itemName: string) => {
        dispatch(setIngredients({ ingredientId: itemName.replace(/ /g, "_") }));
        setCheckedItems((prev) => ({
            ...prev,
            [itemName]: prev[itemName] ?? false ? false : true,
        }));
    };
    // Call ingredients from redux
    const ingredientList = useTypedSelector(state => state.home.ingredientId);


    return (
        <SafeAreaView>
            <View
                style={styles.container}
            >
                <IconButton names="arrow-left" gradientColors={["transparent", "transparent"]}
                    color={"black"} onPress={() => {
                        navigation.navigate(RootScreens.OCAMERA as never);
                    }} ></IconButton>
                <Text style={{ fontSize: 18, marginVertical: 10, fontWeight: '700' }}>Add Ingredients</Text>

                <IconButton
                    names="home"
                    gradientColors={["transparent", "transparent"]}
                    color={"black"}
                    onPress={handlePress}
                ></IconButton>
            </View>
            <View style={styles.searchBarContainer}>
                <MaterialIcons name="add-circle" size={30} color="green" />
                <TextInput
                    style={styles.input}
                    placeholder="Add Ingredients ..."
                    placeholderTextColor="gray"
                    value={query}
                    onChangeText={setQuery}
                />
                {
                    query.length > 0 && (
                        <TouchableOpacity onPress={() => setQuery("")}>
                            <MaterialIcons name="cancel" size={20} color="gray" style={{ marginRight: 10 }} />
                        </TouchableOpacity>
                    )
                }
                
            </View>

            {ingredientList?.length > 0 && (
                <View style={styles.selectedItemContainer}>
                    <Text>Selected Ingredients: </Text>
                    <FlatList
                        data={ingredientList}
                        numColumns={3}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={({ item }) => (
                            <TouchableOpacity onPress={() => removeIngredient(item)}>
                                <View style={styles.ingredientList}>
                                    <Text style={{ color: '#000', }}>{item}</Text>
                                    <MaterialIcons name="cancel" size={20} color="red" />
                                </View>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            )}
            {suggestions?.length > 0 &&
                (
                    <FlatList
                        data={suggestions}
                        keyExtractor={(item, index) => (item?.id ? item.id.toString() : index.toString())}
                        renderItem={({ item }) => {
                            return (

                                <TouchableOpacity style={styles.ingredientContainer} onPress={() => setQuery(item.name)}>
                                    {item.image ? (
                                        <View style={{ height: 50, width: 50, marginVertical: 5 }}>
                                            <Image
                                                source={{ uri: `https://spoonacular.com/cdn/ingredients_100x100/${item.image}` }}
                                                style={styles.img}
                                            />
                                        </View>

                                    ) : (
                                        <></>
                                    )}
                                    <Text style={styles.text} numberOfLines={2} ellipsizeMode="tail">
                                        {item.name}
                                    </Text>

                                    <Checkbox style={styles.checkbox}
                                        value={isCheckedItems[item.name.replace(/ /g, "_")] || false}
                                        onValueChange={() => toggleCheckbox(item)}
                                    />
                                </TouchableOpacity>
                            );
                        }}
                    />
                )}

        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 5,
        paddingHorizontal: 20,
    },
    camera: {
        flex: 1,
        borderRadius: 20,
        width: '100%'
    },
    searchBarContainer: {
        display: "flex",
        padding: width * 0.01,
        flexDirection: 'row',
        width: '90%',
        backgroundColor: '#fff',
        borderRadius: 20,
        alignItems: 'center',
        marginHorizontal: '5%',
        borderWidth: 0.5,

    },
    input: {
        flex: 1,
        marginHorizontal: 10,
    },
    ingredientContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center',
        marginHorizontal: 15
    },
    checkbox: {
        marginRight: 15,
    },
    text: {
        padding: 10,
        justifyContent: "center",
        overflow: "hidden",
        width: width / 3 + 30
    },
    img: {
        width: '100%',
        height: '100%',
        marginLeft: 15,

    },
    selectedItemContainer: {
        margin: '5%'
    },
    ingredientList: {
        padding: 10,
        borderRadius: 20,
        borderWidth: 1,
        backgroundColor: "#fff",
        margin: 5,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: "space-between",
        alignItems: 'center',
    }

});
