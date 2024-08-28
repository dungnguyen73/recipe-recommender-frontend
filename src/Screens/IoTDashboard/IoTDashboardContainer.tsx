import { IotDashboard } from "./IotDashboard";
import { Pressable, Text , StyleSheet} from "react-native"
import React, { useEffect, useState } from "react";
import { NativeStackScreenProps} from "@react-navigation/native-stack";
import { RootScreens } from "..";
import { RootStackParamList } from "@/Navigation";
import { useSelector } from "react-redux";
import { View } from "native-base";
import { SafeAreaView } from 'react-native-safe-area-context'
import { FontAwesome6, FontAwesome } from '@expo/vector-icons';
import { useFonts } from "expo-font";
import { TextInput } from "react-native-paper";
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";

export type IoTDashboard_NavigatorProps = NativeStackScreenProps<
  RootStackParamList,
  RootScreens.IOTDASHBOARD
>

type Token = {
  token: string;
  refreshToken: string;
  scope: null;
}

export const IoTDashboardContainer = ({navigation,}: IoTDashboard_NavigatorProps) => {
  const { userData } = useSelector((state: any) => state.auth);
  const [token, setToken] = useState<Token>({
    token: "",
    refreshToken: "",
    scope: null,
  })
  const [deviceID, setDeviceID] = useState<string>("")
  const [fontsLoaded] = useFonts({
    // "Poppins-SemiBold": Poppins_SemiBold,
    // "Poppins-Regular": Poppins_Regular,
    "Poppins-Bold": Poppins_Bold,
  })
  // console.log(userData);

  // Get Iot Token for authentication
  const getIotToken = async () => {
    try {
      const response = await fetch("http://demo.thingsboard.io/api/auth/login", {
        method: 'POST',
        body: JSON.stringify({
          username: "phamvannhatvu@gmail.com",
          password: "thingsboardtest"
        })
      })
      const json = await response.json();
      // console.log(json)
      setToken(json)
    }
    catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getIotToken()
  }, []);

  const goBackToUserProfile = () => {
    navigation.goBack();
  }

  const updateDeviceID = (value: string) => {
    setDeviceID(value)
    // console.log("Id da nhap:", deviceID.toString())
    // console.log("Id tren server:", userData.user.monitorId)
    // console.log(typeof userData.user.monitorId)
    // console.log(deviceID.toString() !== userData.user.monitorId)
    // console.log(("4d1ba020-ddd6-11ee-8542-2546a9cc72d5" === "4d1ba020-ddd6-11ee-8542-2546a9cc72d5"))
    // if (deviceID.toString() !== userData.user.monitorId) {
    //   alert("Invalid device ID")
    // }
  }
  
  if ((userData !== null) || (fontsLoaded)) {

    if ((deviceID.toString() !== userData.user.monitorId) || (deviceID == "")) {
      if (deviceID !== "") {
        alert("Invalid device ID")
      }
      return <SafeAreaView style={{flex:1}}>
        <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginVertical: 10 }}>
                  <Pressable onPress={goBackToUserProfile} >
                      <FontAwesome name="arrow-left" size={24} />
                  </Pressable>
                  <Text style={{ fontSize: 18 , fontFamily: "Poppins-Bold"}}>Hệ thống IoT</Text>
                  <Pressable onPress={() => {}} >
          {/* <SimpleLineIcons name="options-vertical" size={24} /> */}
        </Pressable>
              </View>
          <View style={{flex: 2, alignItems: "center"}}>
            <Text style={{marginBottom: 10, fontFamily: "Poppins-Bold", fontSize: 18}}>Nhập vào ID thiết bị IoT</Text>
            <TextInput style={styles.input} onSubmitEditing={(value) => updateDeviceID(value.nativeEvent.text)}>
            </TextInput>
          </View>
      </SafeAreaView>
    }
    else {
      // wait to acquire token before rendering
      if (token.token != "") {
        return <IotDashboard token={token.token} navigation={goBackToUserProfile} device_ID={deviceID}/>;
      }
      else {
        return <Text>Loading...</Text>
      }
    }
  }
  else {
    return <Text>Loading...</Text>
  }
};

const styles = StyleSheet.create({
  input: {
    borderColor: "gray",
    width: "95%",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginLeft: 10,
    marginRight: 10
  },
});