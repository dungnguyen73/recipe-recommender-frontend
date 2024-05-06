import { IotDashboard } from "./IotDashboard";
import { Text } from "react-native"
import React, { useEffect, useState } from "react";
import { NativeStackScreenProps} from "@react-navigation/native-stack";
import { RootScreens } from "..";
import { RootStackParamList } from "@/Navigation";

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
  const [token, setToken] = useState<Token>({
    token: "",
    refreshToken: "",
    scope: null,
  })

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

  // wait to acquire token before rendering
  if (token.token != "") {
    return <IotDashboard token={token.token} navigation={goBackToUserProfile}/>;
  }
  else {
    return <Text>Loading...</Text>
  }
};