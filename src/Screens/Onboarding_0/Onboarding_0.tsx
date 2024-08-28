import * as React from 'react';
import { View, Image, Text , StyleSheet, ImageBackground, Pressable} from 'react-native';
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/Navigation";
import { RootScreens } from "..";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFonts } from "expo-font";
import {ArrowForwardIcon, Spinner} from 'native-base';
import background from "assets/Background/Onboarding_0_cover.png";
import logo from "assets/Logo.png";
import slogan from "assets/slogan.png";
import Poppins_Black from "assets/Fonts//Poppins/Poppins-Black.ttf";
import Poppins_Regular from "assets/Fonts/Poppins/Poppins-Regular.ttf";
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";
import Berkshire_Swash from "assets/Fonts/Berkshire_Swash/BerkshireSwash-Regular.ttf";
import { Button } from '@/Components';




type Onboarding_0ScreenNavigatorProps = NativeStackScreenProps<
  RootStackParamList,
  RootScreens.ONBOARDING_0
>;

// const insets = useSafeAreaInsets();

export const Onboarding_0 = ({ navigation, }: Onboarding_0ScreenNavigatorProps) => {
    const [fontsLoaded] = useFonts({
        "Poppins-Black": Poppins_Black,
        "Poppins-Regular": Poppins_Regular,
        "Poppins-Bold": Poppins_Bold,
        "Berkshire_Swash": Berkshire_Swash,
    })
    if (!fontsLoaded) {
        return (
            <Spinner style={{ flex: 1, alignContent: "center", alignItems: "center" }} />
        )
    }
    return (
        <View style={styles.container}>
            <ImageBackground source={background} resizeMode='cover' style={styles.background_image}>
                <SafeAreaView style={styles.upper_background_view}>
                    <Image source={logo} resizeMode='cover' style={styles.logo_image}/>
                    <Text style={styles.AppName}>
                        <Text style={{ color: '#D84012' }}>Recipe</Text>
                        <Text style={{ color: '#FCCE0B' }}>Lens</Text>
                    </Text>
                    <Text style={styles.sloganText}>
                    Cook smart
                    </Text>
                    <Text style={[styles.sloganText, { color: "#fff", fontStyle: 'italic' }]}>
                    Taste great
                    </Text>

                </SafeAreaView>
                <SafeAreaView style={styles.lower_background_view}>
                    <Button title="Tìm hiểu thêm" onPress={() => navigation.navigate(RootScreens.ONBOARDING_LIST)}></Button>
                    <Pressable onPress={() => navigation.navigate(RootScreens.AUTHEN)}>
                        <Text style={styles.startNow_text}> Hoặc bắt đầu ngay với RecipeLens 
                        <ArrowForwardIcon style={{color:"#fff"}} /></Text>
                    </Pressable>
                </SafeAreaView>
            </ImageBackground>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
    },
    background_image: {
        flex: 1,
        shadowColor: "black",
        shadowOpacity: 0.8,
    },
    upper_background_view: {
        flex: 1,
        alignItems: 'center',
        width: '100%',
    },
    logo_image: {
        width: '51%',
        marginTop: 20,
    },
    sloganText: {
        alignContent: 'center',
        fontFamily: 'Poppins-Regular',
        fontSize: 26,
        color: "#f58a42",
        textTransform: 'uppercase',
        marginBottom: -20,
    },
    // slogan_text_2: {
    //     alignContent: 'center',
    //     fontFamily: 'Poppins-Regular',
    //     fontSize: 26,
    //     color: "#fff",
    //     textTransform: 'uppercase',
    // },
    lower_background_view: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    startNow_text: {
        marginTop: "3%",
        alignContent: "center",
        fontFamily: "Poppins-Regular",
        fontSize: 14,
        color: '#fff',
    },
    AppName: {
        fontFamily: "Berkshire_Swash",
        fontSize: 64,
        color: '#D84012',
        textShadowOffset: { width: 50, height: -5 },
        textShadowColor: 'rgba(237, 237, 237, 0.8)',
        // backgroundColor: '#ffff',
    }   
})