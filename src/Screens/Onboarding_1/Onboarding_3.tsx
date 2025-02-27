import { Text, Image, StyleSheet, View, ImageBackground, Pressable } from 'react-native'
import React, { Component } from 'react';
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { Item_props } from "./Onboarding_list";
import background from "assets/Background/Onboarding_3_cover.png";
import logo from "assets/Logo.png";
import Raleway_Bold from "assets/Fonts/Raleway/static/Raleway-Bold.ttf";
import Raleway_Regular from "assets/Fonts/Raleway/static/Raleway-Regular.ttf";
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";
import { Paginator } from './Paginator';
import { Button } from '@/Components';
import { Spinner } from 'native-base';
import { i18n,LocalizationKey } from '@/Localization';


export const Onboarding_3 = ({buttonClick, navigation}: Item_props) => {
    const [fontsLoaded] = useFonts({
        "Raleway-Bold": Raleway_Bold,
        "Raleway-Regular": Raleway_Regular,
        "Poppins-Bold": Poppins_Bold,
    })
    if (!fontsLoaded) {
        return (
            <Spinner style={{ flex: 1, alignContent: "center", alignItems: "center" }} />
        )
    }
    const PageOrder = 2;
   
    return (
      <View style={styles.container_view}>
        <ImageBackground source={background} resizeMode="cover" style={styles.background_image}>
        <LinearGradient colors={['rgba(0, 0, 0, 0.2)', 'rgba(0, 0, 0, 0.8)']} style={[styles.gradient]}>
            <SafeAreaView style={styles.background_view}>
                <Image source={logo} resizeMode="cover" style={styles.logo_image}></Image>
                <Text style={styles.title_text}>{i18n.t(LocalizationKey.ON3_TEXT1)}</Text>
                <Text style={styles.body_text}>{i18n.t(LocalizationKey.ON3_TEXT2)}</Text>
                {/* <Text style={[styles.body_text,{marginBottom:40}]}>RecipeLens đã sẵn sàng!</Text> */}
                <Button title={i18n.t(LocalizationKey.STARTAPP)} onPress={() => {navigation()}}></Button>
                <Paginator PageOrder={PageOrder}></Paginator>
            </SafeAreaView>
            </LinearGradient>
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
    gradient: {
        // flexWrap: "wrap",
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',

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
        textAlign:'center',
        alignContent: "center",
        fontFamily: "Raleway-Regular",
        fontSize: 16,
        lineHeight: 22,
        color: "#FFFEFE",
        marginBottom:40
    },
})