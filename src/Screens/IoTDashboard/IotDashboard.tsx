import { Text, StyleSheet, View, Dimensions } from 'react-native'
import React, { Component } from 'react'
import {LineChart} from "react-native-chart-kit"
import { SafeAreaView } from 'react-native-safe-area-context'
import { FontAwesome6 } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from "expo-font";
import Poppins_Bold from "assets/Fonts/Poppins/Poppins-Bold.ttf";

export const IotDashboard = () => {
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
                <Text style={styles.temp_text}>{Math.round(Math.random() * 100)}°C</Text>
            </View>
            <View style={styles.humid_info_view}>
                <Text style={styles.humid_label_text}><Ionicons name="water" size={25}/>Humidity</Text>
                <Text style={styles.humid_text}>{Math.round(Math.random() * 100)}%</Text>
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
                data: [
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                ]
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
                data: [
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                  Math.random() * 100,
                ]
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