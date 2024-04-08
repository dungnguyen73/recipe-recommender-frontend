import * as React from 'react';
import { View, Image, Text, StyleSheet, ImageBackground } from 'react-native';
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { Item_props } from "./Onboarding_list";
import { Paginator, Paginator_props } from './Paginator';
// import { NativeStackScreenProps } from "@react-navigation/native-stack";
// import { RootStackParamList } from "@/Navigation";
// import { RootScreens } from "..";
// import assets
import background from "assets/Background/Onboarding_1_cover.png";
import Poppins_SemiBold from "assets/Fonts/Poppins/Poppins-SemiBold.ttf";
import Poppins_Regular from "assets/Fonts/Poppins/Poppins-Regular.ttf";
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";

// type Onboarding_1ScreenNavigatorProps = NativeStackScreenProps<
//   RootStackParamList,
//   RootScreens.ONBOARDING_1
// >;

// type onPress = () => void;

export const Onboarding_1 = ({ buttonClick, navigation }: Item_props) => {
    const [fontsLoaded] = useFonts({
        "Poppins-SemiBold": Poppins_SemiBold,
        "Poppins-Regular": Poppins_Regular,
        "Poppins-Bold": Poppins_Bold,
    })
    if (!fontsLoaded) {
        return (
            <Text>Loading...</Text>
        )
    }
    const PageOrder = 0;
    return (
        <View style={styles.container_view}>
            <ImageBackground source={background} resizeMode='cover' style={styles.background_image}>
                <SafeAreaView style={styles.upper_background_view}>
                    <Text style={styles.title_text}>Nhận diện dễ dàng</Text>
                    <Text style={styles.body_text}>Nhập nhanh tất cả nguyên liệu</Text>
                    <Text style={styles.body_text}>chỉ trong vài giây</Text>
                </SafeAreaView>
                <SafeAreaView style={styles.lower_background_view}>
                    <LinearGradient colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 1)']} style={[styles.gradient]}>
                        {/* <View style={styles.text_view}>
                            <Text onPress={() => {navigation()}} style={styles.skip_text}>Bỏ qua</Text>
                            <Text onPress={() => {buttonClick()}} style={styles.next_text}>Tiếp theo</Text>
                            
                        </View>
                        <View style={{marginTop: '6%'}}>
                        <Paginator PageOrder={PageOrder}></Paginator>
                        </View> */}
                        <View style={{ flexDirection: 'row', marginTop:'5%' }}>
                            <View style={[styles.item, { alignItems: 'flex-start', }]}>
                                <Text onPress={() => { navigation() }} style={styles.skip_text}>Bỏ qua</Text>
                            </View >
                            <View style={[styles.item, { alignItems: 'flex-end', }]}><Text onPress={() => { buttonClick() }} style={styles.next_text}>Tiếp theo</Text></View>

                        </View>
                        <View style={{marginTop:'3%'}}><Paginator PageOrder={PageOrder}></Paginator></View>
                    </LinearGradient>
                </SafeAreaView>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container_view: {
        flex: 1,
        justifyContent: "center",
    },
    background_image: {
        flex: 1,
        backgroundColor: "black",
        shadowColor: "black",
    },
    upper_background_view: {
        flex: 9,
        alignItems: "center",
    },
    title_text: {
        marginTop: 16,
        marginBottom: 17,
        fontFamily: "Poppins-SemiBold",
        fontSize: 27,
        lineHeight: 38,
        color: "#FFF",
    },
    body_text: {
        alignContent: "center",
        fontFamily: "Poppins-Regular",
        fontSize: 16,
        lineHeight: 22,
        color: "#FFF",
    },
    lower_background_view: {
        flex: 1,
        justifyContent: 'center',

    },
    gradient: {
        // flexWrap: "wrap",
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',

    },
    text_view: {
        marginTop: '12%',
        // backgroundColor: 'red',
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        alignItems: "baseline",
    },
    skip_text: {
        paddingLeft: 37,
        fontFamily: "Poppins-Bold",
        fontSize: 18,
        lineHeight: 25,
        color: "#FFF",
    },
    next_text: {
        paddingRight: 37,
        fontFamily: "Poppins-Bold",
        fontSize: 18,
        lineHeight: 25,
        color: "#00D03A",
    },
    paginator_view: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "flex-end",
        alignItems: "center",
    },
    item: {
        flex: 1,
        justifyContent: 'center',
        width: '50%',
    }
})