import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { HomeContainer } from "@/Screens/Home";
import { NotifyContainer } from "@/Screens/Notify/NotifyContainer";
import { StyleSheet } from "react-native";
import { FavouriteIcon } from "native-base";
// import Icon from 'react-native-vector-icons/Ionicons';
import { RootScreens } from "@/Screens";
const Tab = createBottomTabNavigator();
import { Icon } from "native-base";
import { Foundation } from '@expo/vector-icons';
import { Ionicons } from '@expo/vector-icons'; 
import { AntDesign } from '@expo/vector-icons';
import { CameraButton } from "@/Components";
import { FontAwesome } from '@expo/vector-icons';
import { CameraContainer } from "@/Screens/Camera/CameraContainer";
import { FavouriteContainer } from "@/Screens/Favorite/FavouriteContainer";
import { UserProfileContainer } from "@/Screens/UserProfile/UserProfileContainer";
import { Onboarding_3 } from "@/Screens/Onboarding_1/Onboarding_3";
// @refresh reset
export const MainNavigator = () => {
  return (
    <Tab.Navigator
    screenOptions={ ({route}) =>( {
        headerShown: false,
        tabBarActiveTintColor: '#fff',
        tabBarStyle: styles.tabbar,
    })}
    >
      <Tab.Screen
        name={RootScreens.HOME}
        component={HomeContainer}
        options={{
            tabBarIcon: ({ color, size }) => (
                <Foundation name="home" size={size} color={color} />
            ),
        //   tabBarLabelPosition: "beside-icon",
        }}
      />
       <Tab.Screen
        name={RootScreens.FAVOURITE}
        component={FavouriteContainer}
        options={{
            tabBarIcon:({color, size}) =>(
                <AntDesign name="heart" size={size} color={color} />
            )
        }}
      />
     
        <Tab.Screen
        name={RootScreens.CAMERA}
        component={CameraContainer}
        options={{
            tabBarIcon:() =>(
                <CameraButton />
            ),
        tabBarIconStyle: styles.camera,
        tabBarLabel: "",
         //tabBarStyle: styles.camera,
        //   tabBarLabelPosition: "beside-icon",
        }}
      />
        <Tab.Screen
        name={RootScreens.NOTIFY}
        component={NotifyContainer}
        options={{
            tabBarIcon:({color, size}) =>(
                <Ionicons name="notifications" size={size} color={color} />
            )
        //   tabBarIconStyle: { display: "none" },
        //   tabBarLabelPosition: "beside-icon",
        }}
      />
       <Tab.Screen
        name={RootScreens.USERPROFILE}
        component={UserProfileContainer}
        options={{
            tabBarIcon:({color, size}) =>(
                <FontAwesome name="user" size={size} color={color} />
            )
        }}
      />
       
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
    tabbar:{
        backgroundColor: '#1e1e1e',
    },
    camera:{
      backgroundColor: '#1e1e1e',
      position: 'absolute',
      top: '-70%',
      borderRadius: 40,
        width: 80,
        height: 80, 
        justifyContent: 'center',
        alignItems: 'center',
    }
})