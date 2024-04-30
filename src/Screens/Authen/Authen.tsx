import { i18n, LocalizationKey } from "@/Localization";
import React from "react";
import { View, Text, StyleSheet, Image, Dimensions, Pressable } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading } from "native-base";
import { Recipe } from "@/Services";
import authenImage from "assets/Background/Authen.png";
import { Button } from "@/Components";
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';

const widthscreen = Dimensions.get('screen').width;

export const Authen = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Image source={authenImage} style={styles.image} />
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={{ marginVertical: 10, fontSize: 32, fontWeight: '600' }}>Khám phá RecipeLens</Text>
          <Text style={{ marginVertical: 10 }}>Có ngay món ăn ngay tầm tay</Text>
        </View>
        <View style={styles.buttonContainer}>
          <Button title="Đăng nhập" onPress={() => {
            navigation.navigate(RootScreens.LOGIN as never)
          }}/>
        </View>
        <View style={styles.buttonContainer}>
          <Pressable style={styles.button} onPress={() => {
            navigation.navigate(RootScreens.REGISTER as never)
          }}>
            <Text style={styles.buttonText}>Đăng ký</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Pressable style={{ marginVertical: 10 }} onPress={() => {
            navigation.navigate(RootScreens.MAIN as never)
          }}>
            <Text style={{ color: '#8E98A8' }}>Tiếp tục và đăng ký sau</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    flex: 1.2,
    width: widthscreen
  },
  body: {
    flex: 1,
    width: '100%',
    // alignItems: "center",
    // justifyContent: "center",
  },
  header: {
    alignItems: "center",
    justifyContent: "flex-start",
    marginVertical: 20
  },
  buttonContainer: {
    width: '100%',
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10
  },
  footer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: 40,

  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 54,
    width: "90%",
    borderRadius: 20,
    backgroundColor: 'transparent',
    borderWidth: 0.2,
  },
  buttonText: {
    alignContent: "center",
    fontFamily: "Poppins-Bold",
    fontSize: 19,
    lineHeight: 27,
    color: '#000',
  }
});
