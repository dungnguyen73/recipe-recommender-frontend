import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { HomeContainer } from "@/Screens/Home";
import { StyleSheet } from "react-native";
import { RootScreens } from "@/Screens";
const Tab = createBottomTabNavigator();
import { FontAwesome } from '@expo/vector-icons';
import { CameraContainer } from "@/Screens/Camera/CameraContainer";
import { UserProfileContainer } from "@/Screens/UserProfile/UserProfileContainer";
import TabBar from "@/Components/TabBar";

// @refresh reset
export const MainNavigator = () => {
  return (
    <Tab.Navigator
    screenOptions={ ({route}) =>( {
        headerShown: false,
        tabBarActiveTintColor: '#fff',
        tabBarStyle: styles.tabbar,
    })}
    tabBar={props=> <TabBar {...props} />}>
      <Tab.Screen
        name={RootScreens.HOME}
        component={HomeContainer}
        options={{
          tabBarLabel: "Home",  
          tabBarIconStyle: { display: "none" },
          tabBarLabelPosition: "beside-icon",
        }}
      />
      <Tab.Screen
        name={RootScreens.CAMERA}
        component={CameraContainer}

        options={{
          tabBarIconStyle: { display: "none" },
          tabBarLabelPosition: "beside-icon",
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