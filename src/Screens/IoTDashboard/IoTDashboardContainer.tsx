import { IotDashboard } from "./IotDashboard";
import { Text } from "react-native"
import React, { useEffect, useState } from "react";

type Token = {
  token: string;
  refreshToken: string;
  scope: null;
}

export const IoTDashboardContainer = () => {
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

  // wait to acquire token before rendering
  if (token.token != "") {
    return <IotDashboard token={token.token}/>;
  }
  else {
    return <Text>Loading...</Text>
  }
};