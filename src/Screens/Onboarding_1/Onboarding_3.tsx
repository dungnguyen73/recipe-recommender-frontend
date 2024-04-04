import { Text, Image, StyleSheet, View, ImageBackground, Pressable } from 'react-native'
import React, { Component } from 'react'
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { Item_props } from "./Onboarding_list";
// import assets
import background from "assets/Background/Onboarding_3_cover.png";
import logo from "assets/Logo.png";
import Raleway_Bold from "assets/Fonts/Raleway/static/Raleway-Bold.ttf";
import Raleway_Regular from "assets/Fonts/Raleway/static/Raleway-Regular.ttf";
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";
import { Paginator } from './Paginator';

export const Onboarding_3 = ({buttonClick, navigation}: Item_props) => {
    const [fontsLoaded] = useFonts({
        "Raleway-Bold": Raleway_Bold,
        "Raleway-Regular": Raleway_Regular,
        "Poppins-Bold": Poppins_Bold,
    })
    if (!fontsLoaded) {
        return (
            <Text>Loading...</Text>
        )
    }
    const PageOrder = 2;
    return (
      <View style={styles.container_view}>
        <ImageBackground source={background} resizeMode="cover" style={styles.background_image}>
            <SafeAreaView style={styles.background_view}>
                <Image source={logo} resizeMode="cover" style={styles.logo_image}></Image>
                <Text style={styles.title_text}>Cùng RecipeLens nấu thôi!</Text>
                <Text style={styles.body_text}>Chọn công thức bạn yêu thích nhất</Text>
                <Text style={styles.body_text}>RecipeLens đã sẵn sàng!</Text>
                <Pressable style={styles.start_button}>
                    <Text style={styles.start_text}>Bắt đầu với RecipeLens</Text>
                </Pressable>
                <Paginator PageOrder={PageOrder}></Paginator>
            </SafeAreaView>
        </ImageBackground>
      </View>
    )
}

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
    background_view: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center",
    },
    logo_image: {
        marginBottom: 18,
    },
    title_text: {
        marginBottom: 13,
        alignContent: "center",
        fontFamily: "Raleway-Bold",
        fontSize: 28,
        lineHeight: 39,
        color: "#FFF",
    },
    body_text: {
        alignContent: "center",
        fontFamily: "Raleway-Regular",
        fontSize: 16,
        lineHeight: 22,
        color: "#FFFEFE",
    },
    start_button: {
        justifyContent: 'center',
        alignItems: 'center',
        height: 54,
        width: "90%",
        borderRadius: 20,
        marginTop: 40,
        marginBottom: 15,
        backgroundColor: '#008000',
    },
    start_text: {
        alignContent: "center",
        fontFamily: "Poppins-Bold",
        fontSize: 18,
        lineHeight: 25,
        color: "#FFF",
    }
})