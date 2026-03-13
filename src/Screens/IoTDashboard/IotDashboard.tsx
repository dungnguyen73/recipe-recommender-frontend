import { Text, StyleSheet, View, Dimensions, Pressable, ScrollView } from 'react-native'
import React, { Component, useState, useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FontAwesome6, FontAwesome } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from "expo-font";
// import { getIotToken } from "@/Services/IoT"
import axios, { Axios } from "axios";
import init_data from "@/Config/IoT_init_state.json";
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";
import { color } from 'native-base/lib/typescript/theme/styled-system';
// import {IoTDashboard_NavigatorProps} from "./IoTDashboardContainer"


type Info_piece = {
  ts: number;
  value: string;
}

type Token_bearer = {
  device_ID: string;
  token: string;
  navigation: any
}

export const IotDashboard = ({token, navigation, device_ID}: Token_bearer) => {
    const [data, setData] = useState({
      temperature: [],
      humidity: [],
      light: [],
    })

    
    const getIotInfo = async () => {
      let currentTimeStamp = Date.now()
      let oneMinuteAgoTimeStamp = currentTimeStamp - 60000
      let URL = `http://demo.thingsboard.io/api/plugins/telemetry/DEVICE/${device_ID}/values/timeseries?keys=temperature%2Chumidity%2Clight&startTs=${oneMinuteAgoTimeStamp}&endTs=${currentTimeStamp}`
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

    let temp_ts = init_data.temperature.map((item: Info_piece) => +item.ts)
    let humid_ts = init_data.humidity.map((item: Info_piece) => +item.ts)
    if ((data.temperature != undefined) && (data.humidity != undefined)) {
      temp_ts = data.temperature.map((item: Info_piece) => +item.ts)
      humid_ts = data.humidity.map((item: Info_piece) => +item.ts)
    }
    let temp_label: string[] = [];
    let humid_label: string[] = [];
    for (var i = 0; i < temp_ts.length; i++) {
      if (i % 8 == 0) {
        let date_temp = new Date(temp_ts[i])
        let date_humid = new Date(humid_ts[i])
        temp_label.push(`${date_temp.getHours()}:${date_temp.getMinutes()}:${date_temp.getSeconds()}`)
        humid_label.push(`${date_humid.getHours()}:${date_humid.getMinutes()}:${date_humid.getSeconds()}`)
      }
    }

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
        <ScrollView style={{flex: 1, marginHorizontal: "5%"}}>
        <View style={{flex: 0.2, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginVertical: 10 }}>
                <Pressable onPress={navigation} >
                    <FontAwesome name="arrow-left" size={24} />
                </Pressable>
                <Text style={{ fontSize: 18 , fontFamily: "Poppins-Bold"}}>Hệ thống IoT</Text>
                <Pressable onPress={() => {}} >
          {/* <SimpleLineIcons name="options-vertical" size={24} /> */}
        </Pressable>
            </View>
        <View style={styles.number_info_view}>
            <View style={styles.temp_info_view}>
                <Text style={styles.temp_label_text}>Nhiệt độ</Text>
                <Text style={styles.temp_text}>{Math.round(temp_cur * 100)/100}°C</Text>
            </View>
            <View style={styles.humid_info_view}>
                <Text style={styles.humid_label_text}>Độ ẩm</Text>
                <Text style={styles.humid_text}>{Math.round(humid_cur * 100)/100}%</Text>
            </View>
        </View>
        <View style={styles.chart_info_view}>
        <Text style={{marginLeft: 5, fontSize: 16, fontFamily: "Poppins-Bold", marginVertical:10}}>Biểu đồ nhiệt độ</Text>
        {/*<LineChart*/}
        {/*  data={{*/}
        {/*    // labels: ["January", "February", "March", "April", "May", "June"],*/}
        {/*    labels: temp_label.reverse(),*/}
        {/*    datasets: [*/}
        {/*      {*/}
        {/*        data: temp_data.length>0? temp_data.reverse(): [11]*/}
        {/*      },*/}
        {/*      {*/}
        {/*        data: [0],*/}
        {/*        withDots: false*/}
        {/*      },*/}
        {/*      {*/}
        {/*        data: [50],*/}
        {/*        withDots: false*/}
        {/*      }*/}
        {/*    ]*/}
        {/*  }}*/}
        {/*  width={Dimensions.get("window").width*0.9} // from react-native*/}
        {/*  height={220}*/}
        {/*  yAxisLabel=""*/}
        {/*  yAxisSuffix="°C"*/}
        {/*  yAxisInterval={1} // optional, defaults to 1*/}
        {/*  fromZero={true}*/}
        {/*  chartConfig={{*/}
        {/*    backgroundColor: "#1E1E1E",*/}
        {/*    backgroundGradientFrom: "#1E1E1E",*/}
        {/*    backgroundGradientTo: "#1E1E1E",*/}
        {/*    decimalPlaces: 2, // optional, defaults to 2dp*/}
        {/*    color: (opacity = 1) => `rgba(249,65,68, ${opacity})`,*/}
        {/*    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,*/}
        {/*    style: {*/}
        {/*      borderRadius: 16*/}
        {/*    },*/}
        {/*    propsForDots: {*/}
        {/*      r: "2",*/}
        {/*      strokeWidth: "1",*/}
        {/*      stroke: "#F94144"*/}
        {/*    },*/}
        {/*  }}*/}
        {/*//   bezier*/}
        {/*  style={{*/}
        {/*    marginVertical: 8,*/}
        {/*    borderRadius: 16*/}
        {/*  }}*/}
        {/*/>*/}
        <Text style={{marginLeft: 5, fontSize: 16, fontFamily: "Poppins-Bold"}}>Biểu đồ độ ẩm</Text>
        {/*<LineChart*/}
        {/*  data={{*/}
        {/*    // labels: ["January", "February", "March", "April", "May", "June"],*/}
        {/*    labels: humid_label.reverse(),*/}
        {/*    datasets: [*/}
        {/*      {*/}
        {/*        data: humid_data.length>0? humid_data.reverse(): [11]*/}
        {/*      },*/}
        {/*      {*/}
        {/*        data: [0],*/}
        {/*        withDots: false*/}
        {/*      },*/}
        {/*      {*/}
        {/*        data: [100],*/}
        {/*        withDots: false*/}
        {/*      }*/}
        {/*    ]*/}
        {/*  }}*/}
        {/*  width={Dimensions.get("window").width*0.9} // from react-native*/}
        {/*  height={220}*/}
        {/*  yAxisLabel=""*/}
        {/*  yAxisSuffix="%"*/}
        {/*  yAxisInterval={1} // optional, defaults to 1*/}
        {/*  fromZero={true}*/}
        {/*  chartConfig={{*/}
        {/*    backgroundColor: "#1E1E1E",*/}
        {/*    backgroundGradientFrom: "#1E1E1E",*/}
        {/*    backgroundGradientTo: "#1E1E1E",*/}
        {/*    decimalPlaces: 2, // optional, defaults to 2dp*/}
        {/*    color: (opacity = 1) => `rgba(13,64,164, ${opacity})`,*/}
        {/*    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,*/}
        {/*    style: {*/}
        {/*      borderRadius: 16*/}
        {/*    },*/}
        {/*    propsForDots: {*/}
        {/*      r: "2",*/}
        {/*      strokeWidth: "1",*/}
        {/*      stroke: "#F94144"*/}
        {/*    }*/}
        {/*  }}*/}
        {/*//   bezier*/}
        {/*  style={{*/}
        {/*    marginVertical: 8,*/}
        {/*    borderRadius: 16*/}
        {/*  }}*/}
        {/*/>*/}
        </View>
        {/* <View style={{flex: 0.25}}>
          <Pressable onPress={navigation}>
            <Ionicons name="arrow-back" size={24} color="black" />
          </Pressable>
        </View> */}
      </ScrollView>
      </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container_view: {
        flex: 1,
        backgroundColor: "#f3f5f7",

    },
    number_info_view: {
        flex: 1,
        flexDirection: "row",
        // marginHorizontal: '5%',
        // height: 220,
        // alignItems: "stretch"
    },
    temp_info_view: {
        flex: 1,
        marginRight: 5,
        alignItems: "center",
        borderRadius: 16,
        backgroundColor: "#FFC7C2",
    },
    temp_label_text: {
        fontSize: 20,
        fontFamily: "Poppins-Bold",
        // color: "#da5d5c"
    },
    temp_text: {
        marginTop: 35,
        fontSize: 40,
        color: "#FF3B30"
    },
    humid_info_view: {
        flex: 1,
        marginLeft: 5,
        alignItems: "center",
        borderRadius: 16,
        backgroundColor: "#E9EBF8"
    },
    humid_label_text: {
        fontSize: 20,
        fontFamily: "Poppins-Bold",
        // color: "#349aff"
    },
    humid_text: {
        marginTop: 35,
        fontSize: 40,
        color: "#0D40A4"
    },
    chart_info_view: {
        flex: 3
    }
})