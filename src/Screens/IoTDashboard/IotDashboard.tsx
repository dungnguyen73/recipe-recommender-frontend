import { Text, StyleSheet, View, Dimensions, Pressable } from 'react-native'
import React, { Component, useState, useEffect } from 'react'
import {LineChart} from "react-native-chart-kit"
import { SafeAreaView } from 'react-native-safe-area-context'
import { FontAwesome6 } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from "expo-font";
// import { getIotToken } from "@/Services/IoT"
import axios, { Axios } from "axios";
import init_data from "@/Config/IoT_init_state.json";
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";
// import {IoTDashboard_NavigatorProps} from "./IoTDashboardContainer"


type Info_piece = {
  ts: number;
  value: string;
}

type Token_bearer = {
  token: string;
  navigation: any
}

export const IotDashboard = ({token, navigation}: Token_bearer) => {
    const [data, setData] = useState({
      temperature: [],
      humidity: [],
      light: [],
    })

    
    const getIotInfo = async () => {
      let currentTimeStamp = Date.now()
      let oneMinuteAgoTimeStamp = currentTimeStamp - 60000
      let URL = `http://demo.thingsboard.io/api/plugins/telemetry/DEVICE/4d1ba020-ddd6-11ee-8542-2546a9cc72d5/values/timeseries?keys=temperature%2Chumidity%2Clight&startTs=${oneMinuteAgoTimeStamp}&endTs=${currentTimeStamp}`
      const AuthStr = 'Bearer '.concat(token)
      axios.get(URL, {headers: {Authorization: AuthStr}})
        .then((reponse : any) => {
          // console.log(reponse.data)
          // d = reponse.data
          setData(reponse.data)
        })
        .catch((error : any) => {
          console.error(error);    
      })
    }

    useEffect(() => {
      getIotInfo()
      setInterval(() => {
        getIotInfo()
      }, 4000)
    }, []);

    // console.log("data: ",data)
    // console.log(init_data.temperature)
    // Format data for ploting
    let temp_data = init_data.temperature.map((item: Info_piece) => +item.value)
    let humid_data = init_data.humidity.map((item: Info_piece) => +item.value)
    if ((data.temperature != undefined) && (data.humidity != undefined)) {
      temp_data = data.temperature.map((item: Info_piece) => +item.value)
      humid_data = data.humidity.map((item: Info_piece) => +item.value)
    }
    const temp_cur = temp_data[0]
    const humid_cur = humid_data[0]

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
                <Text style={styles.temp_text}>{Math.round(temp_cur * 100)/100}°C</Text>
            </View>
            <View style={styles.humid_info_view}>
                <Text style={styles.humid_label_text}><Ionicons name="water" size={25}/>Humidity</Text>
                <Text style={styles.humid_text}>{Math.round(humid_cur * 100)/100}%</Text>
            </View>
        </View>
        <View style={styles.chart_info_view}>
        <Text style={{marginLeft: 5, fontSize: 16, fontFamily: "Poppins-Bold"}}>Temperature Line Chart</Text>
        <LineChart
          data={{
            // labels: ["January", "February", "March", "April", "May", "June"],
            labels: ["1", "2", "3", "4"],
            datasets: [
              {
                data: temp_data.length>0? temp_data.reverse(): [11]
              },
              {
                data: [0],
                withDots: false
              },
              {
                data: [100],
                withDots: false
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
              r: "2",
              strokeWidth: "1",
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
                data: humid_data.length>0? humid_data.reverse(): [11]
              },
              {
                data: [0],
                withDots: false
              },
              {
                data: [100],
                withDots: false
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
              r: "2",
              strokeWidth: "1",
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
        <View style={{flex: 0.25}}>
          <Pressable onPress={navigation}>
            <Ionicons name="arrow-back" size={24} color="black" />
          </Pressable>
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