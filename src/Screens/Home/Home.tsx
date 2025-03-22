import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Pressable,
    ActivityIndicator,
    TextInput,
    ImageBackground,
    Dimensions,
    Image
} from "react-native";
import { Box } from "native-base";
import { RootScreens } from "..";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "@/Navigation";
import { setSearchKey, setRecipe } from "@/Store/reducers";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { CardRecipe } from "@/Components";
import { useDispatch } from "react-redux";
import { CategoryCard } from "@/Components";
import Toast from "react-native-toast-message";
import { RecommendRecipe } from "@/Types";
import NavIcon from "@/Components/NavIcon";
import { MaterialIcons, MaterialCommunityIcons } from "@expo/vector-icons";
import AntDesign from '@expo/vector-icons/AntDesign';
import background from "assets/Background/DiscoverImage.jpg";
import Poor_Story from "assets/Fonts/Poor_Story/PoorStory-Regular.ttf";
import { useFonts } from "expo-font";

const { width } = Dimensions.get("window");
export interface IHomeProps {
    data: RecommendRecipe | any;
    isLoading: boolean;
    dataCategories: {
        id: string;
        imageUri: string;
        title: string;
    }[];
}

type HomeScreenNavigationProp = NavigationProp<RootStackParamList>;

const placeholders = ["Search recipes", "Explore new dishes", " Find ingredients "];

export const Home = (props: IHomeProps) => {
    const [fontsLoaded] = useFonts({
        "Poor_Story": Poor_Story,
    })
    // if (!fontsLoaded) {
    //     return null; 
    // }
    const navigation = useNavigation<HomeScreenNavigationProp>();
    const { data, isLoading, dataCategories } = props;
    const dispatch = useDispatch();
    const [dataSrc, setDataSrc] = useState<any[]>([]);
    const [placeholderIndex, setPlaceholderIndex] = useState(0);


    useEffect(() => {
        const interval = setInterval(() => {
            setPlaceholderIndex((preIndex) => (preIndex + 1) % placeholders.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);
    // recipelens@gmail.com
    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                ListHeaderComponent={
                    <>
                        <SafeAreaView style={styles.upper}>
                            <LinearGradient colors={['rgba(207,247,211,1)', 'rgba(143,216,24,1) 30%']} style={styles.gradient}>
                                <View style={styles.header}>
                                    <Text style={styles.headerText}>{i18n.t(LocalizationKey.APP_GREETING)}</Text>
                                    <Text style={styles.headerTitle}> {i18n.t(LocalizationKey.GREETING_TEXT)} 🤔</Text>
                                </View>
                                <View style={styles.featureContainer}>
                                    <NavIcon nameFeature="Meal Planer" nameIcon="calendar" color="#455A64" />
                                    <NavIcon nameFeature="Shopping Cart" nameIcon="shopping-cart" color="#455A64" />
                                    <View style={styles.shadowIcon}>
                                        <NavIcon nameFeature="Favourite" nameIcon="heart" color="red" onPress={() => navigation.navigate(RootScreens.FAVOURITE as never)} />
                                    </View>

                                </View>
                                <View style={styles.searchBarContainer}>
                                    <MaterialIcons name="search" size={24} color="gray" />
                                    <TextInput
                                        style={styles.input}
                                        placeholder={placeholders[placeholderIndex]}
                                        placeholderTextColor="gray"
                                        onPressIn={() => navigation.navigate(RootScreens.SEARCHINPUT)}
                                    />
                                </View>
                            </LinearGradient>
                        </SafeAreaView>

                        {/* *******Categories Section******* */}
                        <View style={styles.categoryContainer}>
                            <Box>
                                <View style={styles.heading}>
                                    <Text style={styles.categorystyle}>{i18n.t(LocalizationKey.CATEGORY)}</Text>
                                </View>
                                <FlatList
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    data={dataCategories.slice(0, 6)}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <CategoryCard
                                            onPress={() => {
                                                dispatch(setSearchKey({ searchKey: item.id }));
                                                navigation.navigate(RootScreens.SEARCHRESULT);
                                            }}
                                            imageUri={item.imageUri}
                                            title={item.title}
                                        />
                                    )}
                                />
                            </Box>
                        </View>
                        {/* *******Discovery Section****** */}
                        <View style={styles.categoryContainer}>
                            <Box>
                                <View style={styles.heading}>
                                    <Text style={styles.categorystyle}>{i18n.t(LocalizationKey.DISCOVERY)}</Text>
                                </View>
                                <View style={styles.cardContainer}>
                                    <ImageBackground
                                        source={background}
                                        resizeMode="cover"
                                        style={styles.cardImageDiscover}
                                        imageStyle={{ borderRadius: 15 }} // Rounded corners
                                    >
                                        <LinearGradient
                                            colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.8)']}
                                            style={styles.gradientDiscover}
                                        >
                                            <View style={styles.textContainer}>
                                                <Text style={styles.title}>Healthy Food</Text>
                                                <Text style={styles.description}>
                                                    Nourish your body, fuel your soul—healthy food is the first step to a vibrant life
                                                </Text>
                                            </View>
                                        </LinearGradient>
                                    </ImageBackground>
                                </View>


                            </Box>
                        </View>

                        {/* *******Recommended Recipes Header******* */}
                        <View style={styles.recommendedContainer}>
                            <Box style={styles.catalogContainer}>
                                <Text style={{ marginRight: "55%", fontSize: 20, fontWeight: "bold" }}>
                                    {i18n.t(LocalizationKey.RECOMMEND)}
                                </Text>
                                <Pressable
                                    onPress={() => {
                                        dispatch(setSearchKey({ searchKey: "" }));
                                        navigation.navigate(RootScreens.SEARCHRESULT);
                                    }}
                                >
                                    <AntDesign name="arrowright" size={24} color="black" />
                                </Pressable>
                            </Box>
                            {isLoading ? (

                                <SafeAreaView style={styles.loadingindicator}>
                                    <ActivityIndicator size="large" color="#e00f0f" />
                                    <Text>Loading...</Text>
                                </SafeAreaView>
                            ) :
                                (
                                    <FlatList
                                        horizontal
                                        showsHorizontalScrollIndicator={false}
                                        removeClippedSubviews={false}
                                        data={data ? data.slice(0, 6) : []}
                                        keyExtractor={(item) => item.RecipeId}
                                        renderItem={({ item }) => (
                                            <CardRecipe
                                                onPress={() => {
                                                    const x = dispatch(setRecipe({ recipeId: item?.RecipeId }));
                                                    // console.log('detail',x)
                                                    navigation.navigate(RootScreens.DETAIL, {
                                                        authorId: item?.RecipeId,
                                                    });
                                                }}
                                                recipeId={item.RecipeId}
                                                name={item.title}
                                                link={item.image_url}
                                            />
                                        )}
                                        ListFooterComponent={
                                            <>
                                                <View style={styles.footerRecipes}>
                                                    <Pressable
                                                        onPress={() => {
                                                            dispatch(setSearchKey({ searchKey: "" }));
                                                            navigation.navigate(RootScreens.SEARCHRESULT);
                                                        }}
                                                    >
                                                        <AntDesign name="arrowright" size={30} color="white" />
                                                    </Pressable>
                                                </View>
                                            </>
                                        }
                                    />
                                )}
                            <Text style={styles.minifooter}> __ Cook smart - Tast great __ </Text>
                        </View>
                    </>
                }
                data={[]}
                renderItem={() => null}

            />
            <Toast />
        </SafeAreaView>

    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    upper: {
        height: 330
    },
    header: {
        marginTop: 12,
        marginLeft: "5%",
    },
    categoryContainer: {
        marginLeft: "5%",
    },
    catalogContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        paddingVertical: 20,
        paddingHorizontal: 5,
    },
    heading: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 10,
        paddingHorizontal: 5,
        fontWeight: "bold",
    },
    categorystyle: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#000",
        marginVertical: 20,
    },
    recommendedContainer: {
        flex: 1,
        marginHorizontal: "5%",
        marginVertical: 25,
        marginBottom: "30%"
    },
    headerText: {
        marginLeft: 0,
        fontSize: 16,
        color: "#777",
        fontWeight: "bold",
    },
    headerTitle: {
        marginLeft: 0,
        fontSize: 24,
        marginVertical: 10,
        fontWeight: "bold",
        color: "#333",
    },
    loadingindicator: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
    },
    featureContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 40,
        marginVertical: 20
    },
    input: {
        flex: 1,
        marginHorizontal: 10,
    },
    searchBarContainer: {
        display: "flex",
        padding: width * 0.02,
        flexDirection: 'row',
        width: '90%',
        backgroundColor: '#fff',
        borderRadius: 20,
        alignItems: 'center',
        marginHorizontal: '5%'
    },
    gradient: {
        flexWrap: "wrap",
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',

    },
    minifooter: {
        marginTop: 20,
        color: '#B5B5B5',
        textAlign: 'center'
    },
    footerRecipes: {
        top: "40%",
        backgroundColor: "#8FD818",
        padding: 10,
        marginHorizontal: 10,
        borderRadius: 20,

    },
    textContainer: {
        alignItems: 'flex-start',
        paddingBottom: 10,
    },
    title: {
        marginVertical: 10,
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    description: {
        color: 'white',
        fontSize: 16,
        textAlign: 'center',
        fontFamily: "Poor_Story",
    },
    cardContainer: {
        borderRadius: 15,
        overflow: 'hidden',
    },
    cardImageDiscover: {
        width: '97%',
        height: 230,
        borderRadius: 15,
    },
    gradientDiscover: {
        flex: 1,
        justifyContent: 'flex-end',
        padding: 15,
        borderRadius: 15,
        width: '97%',
    },
    shadowIcon: {
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    }
});
