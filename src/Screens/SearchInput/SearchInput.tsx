import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, FlatList, TextInput } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Icon, Box, Button, Input } from "native-base";
import { Recipe } from "@/Types";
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
import AsyncStorage from '@react-native-async-storage/async-storage';
export interface SearchInputProp {
    data: Recipe | any;
    isLoading: boolean;
}
const { width, height } = Dimensions.get("window");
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

    const [query, setQuery] = useState("");
    const [history, setHistory] = useState<string[]>([]);
    const [remove, setRemove] = useState(false);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        try {
            const history = await AsyncStorage.getItem("history");
            if (history) {
                setHistory(JSON.parse(history));
            }
        } catch (err) {
            console.error("Error hadling history", err);
        }
    };

    const saveQuerry = async (q: string) => {
        // Empty string
        if (!q.trim()) return;
        try {
            let updatedHistory = [q, ...history.filter(q => q !== query)];
            updatedHistory = updatedHistory.slice(0, 5);
            setHistory(updatedHistory);
            await AsyncStorage.setItem("history", JSON.stringify(updatedHistory))
        } catch (err) {
            console.error("Error saving history", err);
        }
    }
    const handleSearch = () => {
        saveQuerry(query);
        setQuery("");
         dispatch(setSearchKey({ searchKey: query }));
        navigation.navigate(RootScreens.SEARCHRESULT as never);
    };
    const removeItem = async (item: string) => {
        try {
            const updatedHistory = history.filter(q => q !== item);
            setHistory(updatedHistory);
            await AsyncStorage.setItem("history", JSON.stringify(updatedHistory));
        } catch (err) {
            console.log("Error removing history", err)
        }
    };
    const removeAll = async () => {
        try {
            await AsyncStorage.removeItem("history");
            setHistory([]);

        } catch (err) {
            console.error("Error remove all item", err)
        }
    };
    return (
        <SafeAreaView style={styles.container}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>

                <Pressable onPress={() => {
                    navigation.navigate(RootScreens.HOME as never)
                }}>
                    <AntDesign name="left" size={24} style={{ marginVertical: 10 }} />
                </Pressable>
                <View style={styles.searchBarContainer}>
                    <TextInput
                        style={styles.input}
                        placeholder="Search recipes ..."
                        placeholderTextColor="gray"
                        value={query}
                        onChangeText={setQuery}
                        onSubmitEditing={handleSearch}

                    />
                </View>
            </View>
            <View style={styles.historySection}>
                {(history.length > 0) ?
                    <View style={styles.titleHistoryContainer}>
                        <Text style={{ fontSize: 18, fontWeight: "bold" }}>History</Text>
                        <Pressable onPress={() => removeAll()}>
                            <Text> Remove all</Text>
                        </Pressable>
                    </View>
                    :
                    <></>
                }
                <FlatList
                    data={history}
                    keyExtractor={(item, index) => index.toString()}
                    renderItem={({ item }) => (
                        <View style={styles.historyContainer}>
                            <Pressable onPress={() => setQuery(item)} style={styles.historyItem}>
                                <MaterialIcons name="history" size={24} color="black" />
                                <Text style={styles.historyText}>{item}</Text>
                            </Pressable>
                            <Pressable onPress={() => removeItem(item)}>
                                <MaterialIcons name="cancel" size={24} color="black" />
                            </Pressable>
                        </View>
                    )}
                />
            </View>
        </SafeAreaView>

    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    historySection: {
        marginHorizontal: '5%',
        marginVertical: 20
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
    titleHistoryContainer: {
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: "space-between",

    },
    historyContainer: {
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 8,
        paddingHorizontal: 10,
    },
    historyItem: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1
    },
    historyText: {
        fontSize: 14,
        color: "gray",
        flex: 1,
        marginLeft: 10,
    },
})