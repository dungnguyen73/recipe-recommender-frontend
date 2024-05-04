import { Text, StyleSheet, View, Dimensions } from 'react-native'
import React, { Component, useState, useEffect } from 'react'
import {LineChart} from "react-native-chart-kit"
import { SafeAreaView } from 'react-native-safe-area-context'
import { FontAwesome6 } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from "expo-font";
import axios, { Axios } from "axios"
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";

type Token = {
  token: string;
  refreshToken: string;
  scope: null;
}

type Info_piece = {
  ts: number;
  value: string;
}

export const IotDashboard = () => {
    const [token, setToken] = useState<Token>({
      token: "",
      refreshToken: "",
      scope: null,
    })
    const [data, setData] = useState({
      temperature: [],
      humidity: [],
      light: [],
    })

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
        setToken(json)
      }
      catch (error) {
        console.error(error);
        
      }
    }

    useEffect(() => {
      getIotToken();
    }, []);

    console.log(token)
    console.log(token.token)

    // const getIoTData = async () => {
    //   try {
    //       const request = await fetch("http://demo.thingsboard.io/api/plugins/telemetry/DEVICE/4d1ba020-ddd6-11ee-8542-2546a9cc72d5/values/timeseries?keys=temperature%2Chumidity%2Clight&startTs=1713171773290&endTs=1713171783290", {
    //         method: 'GET',
    //         headers: {
    //           "Bearer": "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJwaGFtdmFubmhhdHZ1QGdtYWlsLmNvbSIsInVzZXJJZCI6IjJkMzg3YTgwLWRkZDYtMTFlZS04NTQyLTI1NDZhOWNjNzJkNSIsInNjb3BlcyI6WyJURU5BTlRfQURNSU4iXSwic2Vzc2lvbklkIjoiYmE5MjE4MDktZTlhMC00N2VhLTk4ZmUtNTE5YWMzYzEyNTFhIiwiaXNzIjoidGhpbmdzYm9hcmQuaW8iLCJpYXQiOjE3MTQ3Mjg5OTIsImV4cCI6MTcxNjUyODk5MiwiZmlyc3ROYW1lIjoiTmjhuq10IFbFqSIsImxhc3ROYW1lIjoiUGjhuqFtIFbEg24iLCJlbmFibGVkIjp0cnVlLCJwcml2YWN5UG9saWN5QWNjZXB0ZWQiOnRydWUsImlzUHVibGljIjpmYWxzZSwidGVuYW50SWQiOiIyYjBhOWUwMC1kZGQ2LTExZWUtODU0Mi0yNTQ2YTljYzcyZDUiLCJjdXN0b21lcklkIjoiMTM4MTQwMDAtMWRkMi0xMWIyLTgwODAtODA4MDgwODA4MDgwIn0.eSDFdpEm_IRedfDKr1Q-MHXDVsjvYLrA4pKfMQXdqpivCfwHO3SzLOcfEa-4KattlHWPUHouY4ulDheXfNcQ7Q"
    //         }
    //       })
    //       const json = await request.json();
    //       setData(json)
    //   }
    //   catch (error) {
    //     console.error(error);
        
    //   }
    // }

    // useEffect(() => {
    //   getIoTData();
    // }, [])

    // let currentTimeStamp = new Date().getTime() - 60000
    // let threeMinutesAgoTimeStamp = currentTimeStamp - 60000
    

    // let URL = `http://demo.thingsboard.io/api/plugins/telemetry/DEVICE/4d1ba020-ddd6-11ee-8542-2546a9cc72d5/values/timeseries?keys=temperature%2Chumidity%2Clight&startTs=${1713171773290}&endTs=${1713171783290}`
    // let URL = "http://demo.thingsboard.io/api/plugins/telemetry/DEVICE/4d1ba020-ddd6-11ee-8542-2546a9cc72d5/values/timeseries?keys=temperature%2Chumidity%2Clight&startTs=1713171773290&endTs=1713171783290"
    let URL = "http://demo.thingsboard.io/api/plugins/telemetry/DEVICE/4d1ba020-ddd6-11ee-8542-2546a9cc72d5/values/timeseries?keys=temperature%2Chumidity%2Clight&startTs=1713171773290&endTs=1713171783290"

    const AuthStr = 'Bearer '.concat(token.token)
    const getIotInfo = () => {
      axios.get(URL, {headers: {Authorization: AuthStr}})
      .then(reponse => {
        console.log(reponse.data)
        setData(reponse.data)
      })
      .catch((error) => {
        console.error(error);
        
      })
    }

    useEffect(() => {
      getIotInfo();
    }, []);

    console.log(data)
    // data.temperature.forEach((item: Info_piece) => console.log(item.value))
    const temp_data = data.temperature.map((item: Info_piece) => +item.value)
    const humid_data = data.humidity.map((item: Info_piece) => +item.value)
    const temp_avg = temp_data.reduce((sum, cur) => sum + cur, 0) / temp_data.length
    const humid_avg = humid_data.reduce((sum, cur) => sum + cur, 0) / humid_data.length
    // console.log(temp_data)

    const [fontsLoaded] = useFonts({
        // "Poppins-SemiBold": Poppins_SemiBold,
        // "Poppins-Regular": Poppins_Regular,
        "Poppins-Bold": Poppins_Bold,
    })
    if (!fontsLoaded) {
        return (
            <Text>Loading...</Text>
        )
    }
    return (
        <SafeAreaView style={styles.container_view}>
        <View style={styles.number_info_view}>
            <View style={styles.temp_info_view}>
                <Text style={styles.temp_label_text}><FontAwesome6 name="temperature-half" size={25}/> Temperature</Text>
                <Text style={styles.temp_text}>{Math.round(temp_avg * 100)/100}°C</Text>
            </View>
            <View style={styles.humid_info_view}>
                <Text style={styles.humid_label_text}><Ionicons name="water" size={25}/>Humidity</Text>
                <Text style={styles.humid_text}>{Math.round(humid_avg * 100)/100}%</Text>
            </View>
        </View>
        <View style={styles.chart_info_view}>
        <Text style={{marginLeft: 5, fontSize: 16, fontFamily: "Poppins-Bold"}}>Temperature Line Chart</Text>
        <LineChart
          data={{
            // labels: ["January", "February", "March", "April", "May", "June"],
            labels: [],
            datasets: [
              {
                data: temp_data.length>0? temp_data: [11]
              }
            ]
          }}
          width={Dimensions.get("window").width} // from react-native
          height={220}
          yAxisLabel=""
          yAxisSuffix="°C"
          yAxisInterval={1} // optional, defaults to 1
          fromZero={true}
          chartConfig={{
            backgroundColor: "#e26a00",
            backgroundGradientFrom: "#da5d5c",
            backgroundGradientTo: "#D27171",
            decimalPlaces: 2, // optional, defaults to 2dp
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            style: {
              borderRadius: 16
            },
            propsForDots: {
              r: "3",
              strokeWidth: "2",
              stroke: "#ffa726"
            }
          }}
        //   bezier
          style={{
            marginVertical: 8,
            borderRadius: 16
          }}
        />
        <Text style={{marginLeft: 5, fontSize: 16, fontFamily: "Poppins-Bold"}}>Humidity Line Chart</Text>
        <LineChart
          data={{
            // labels: ["January", "February", "March", "April", "May", "June"],
            labels: [],
            datasets: [
              {
                data: humid_data.length>0? humid_data: [11]
              }
            ]
          }}
          width={Dimensions.get("window").width} // from react-native
          height={220}
          yAxisLabel=""
          yAxisSuffix="%"
          yAxisInterval={1} // optional, defaults to 1
          fromZero={true}
          chartConfig={{
            backgroundColor: "#e26a00",
            backgroundGradientFrom: "#349aff",
            backgroundGradientTo: "#5EADFC",
            decimalPlaces: 2, // optional, defaults to 2dp
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            style: {
              borderRadius: 16
            },
            propsForDots: {
              r: "3",
              strokeWidth: "2",
              stroke: "#ffa726"
            }
          }}
        //   bezier
          style={{
            marginVertical: 8,
            borderRadius: 16
          }}
        />
        </View>
      </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container_view: {
        flex: 1,
        backgroundColor: "#f3f5f7"
    },
    number_info_view: {
        flex: 1,
        flexDirection: "row",
        // height: 220,
        // alignItems: "stretch"
    },
    temp_info_view: {
        flex: 1,
        marginRight: 2,
        alignItems: "center",
        borderRadius: 16,
        backgroundColor: "#D9D9D9",
    },
    temp_label_text: {
        fontSize: 24,
        fontFamily: "Poppins-Bold",
        color: "#da5d5c"
    },
    temp_text: {
        marginTop: 35,
        fontSize: 40,
        color: "#da5d5c"
    },
    humid_info_view: {
        flex: 1,
        marginLeft: 2,
        alignItems: "center",
        borderRadius: 16,
        backgroundColor: "#D9D9D9"
    },
    humid_label_text: {
        fontSize: 24,
        fontFamily: "Poppins-Bold",
        color: "#349aff"
    },
    humid_text: {
        marginTop: 35,
        fontSize: 40,
        color: "#349aff"
    },
    chart_info_view: {
        flex: 3
    }
})