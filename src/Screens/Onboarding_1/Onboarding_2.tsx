import * as React from 'react';
import { View, Image, Text , StyleSheet, ImageBackground } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import { Item_props } from "./Onboarding_list";
import { Paginator, Paginator_props } from './Paginator';
import background from "assets/Background/Onboarding_2_cover.png";
import Poppins_SemiBold from "assets/Fonts/Poppins/Poppins-SemiBold.ttf";
import Poppins_Regular from "assets/Fonts/Poppins/Poppins-Regular.ttf";
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";
import { Spinner } from 'native-base';
import { i18n,LocalizationKey } from '@/Localization';

export const Onboarding_2 = ({buttonClick, navigation}: Item_props) => {
    const [fontsLoaded] = useFonts({
        "Poppins-SemiBold": Poppins_SemiBold,
        "Poppins-Regular": Poppins_Regular,
        "Poppins-Bold": Poppins_Bold,
    })
    if (!fontsLoaded) {
        return (
            <Spinner style={{ flex: 1, alignContent: "center", alignItems: "center" }} />
        )
    }
    const PageOrder = 1;
    return (
      <View style={styles.container_view}>
        <ImageBackground source={background} resizeMode='cover' style={styles.background_image}>
            <SafeAreaView style={styles.upper_background_view}>
                <Text style={styles.title_text}>{i18n.t(LocalizationKey.ON2_TEXT1)}</Text>
                <Text style={styles.body_text}>{i18n.t(LocalizationKey.ON2_TEXT2)}</Text>
            </SafeAreaView>
            <SafeAreaView style={styles.lower_background_view}>
                <View style={styles.text_view}>
                    <Text onPress={() => {navigation()}} style={styles.skip_text}>{i18n.t(LocalizationKey.SKIP)}</Text>
                    <Text onPress={() => {buttonClick()}} style={styles.next_text}>{i18n.t(LocalizationKey.CONTINUE)}</Text>
                </View>
                <View style={styles.paginator_view}>
                    <Paginator PageOrder={PageOrder}></Paginator>
                </View>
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
        textAlign:'center',
        alignContent: "center",
        fontFamily: "Poppins-Regular",
        fontSize: 16,
        lineHeight: 22,
        color: "#FFF",
    },
    lower_background_view: {
        flex: 1,
        flexWrap: "wrap",
    },
    text_view: {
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
})