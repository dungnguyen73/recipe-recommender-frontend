import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Pressable } from "react-native";
import logo from "assets/Logo.png";
import Poppins_SemiBold from "assets/Fonts/Poppins/Poppins-SemiBold.ttf";
import Poppins_Regular from "assets/Fonts/Poppins/Poppins-Regular.ttf";
import { SafeAreaView } from "react-native-safe-area-context";
import { Card, Avatar, IconButton } from 'react-native-paper'
import { useFonts } from "expo-font";
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import IotIcon from '../../../assets/Icons/IotIcon.png'
import { useNavigation } from '@react-navigation/native';
import { RootScreens } from '@/Screens';
import { logout } from "@/Store/reducers";
import { useDispatch } from 'react-redux';
import { useSelector } from "react-redux";
import NotRegister from "../Register/NotRegister";
import AsyncStorage from '@react-native-async-storage/async-storage';

export const UserProfile = () => {
  const { userData } = useSelector((state: any) => state.auth);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    dispatch(logout());
    await AsyncStorage.removeItem("userData");
    navigation.navigate(RootScreens.LOGIN as never)
  };

  const [fontsLoaded] = useFonts({
    "Poppins_Regular": Poppins_Regular,
    "Poppins-SemiBold": Poppins_SemiBold,
  });
  if (!fontsLoaded) {
    return (
      <Text>Loading...</Text>
    );
  }
  if (userData !== null)
    return (

      <SafeAreaView style={styles.container}>
        <View style={styles.block1}>
          <Text style={styles.NavText}>Profile</Text>
          <Image source={logo} style={styles.avatar} />
          <Text style={styles.name}>{userData?.user?.name || ''}</Text>
          <Text style={styles.email}>{userData?.user?.email || ''}</Text>
        </View>
        <View style={styles.block2}>
          <Text style={{ alignItems: 'flex-start', margin: 20, fontFamily: "Poppins-SemiBold", }}>Settings</Text>
          <Card style={styles.card}>
            <Card.Title style={styles.card} title="Support"
              titleStyle={styles.titleText}
              left={(props) => <Avatar.Icon {...props} style={{ backgroundColor: 'transparent' }} color="#000" icon={({ color, size }) => (
                <Ionicons name="settings" color={color} size={size} />
              )} />}
              right={(props) => <IconButton {...props} icon="chevron-right" onPress={() => { }} />}
            />
            <TouchableOpacity>
              <Card.Title title="App Information"
                titleStyle={styles.titleText}
                left={(props) => <Avatar.Icon {...props} style={{ backgroundColor: 'transparent' }} color="#000" icon={({ color, size }) => (
                  <Ionicons name="apps-sharp" color={color} size={size} />
                )} />}

                right={(props) => <IconButton {...props} icon="chevron-right" />}
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <Card.Title title="Learn more"
                titleStyle={styles.titleText}
                left={(props) => <Avatar.Icon {...props} style={{ backgroundColor: 'transparent' }} color="#000" icon={({ color, size }) => (
                  <Ionicons name="apps-sharp" color={color} size={size} />
                )} />}

                right={(props) => <IconButton {...props} icon="chevron-right" />}
              />
            </TouchableOpacity>
          </Card>
        </View>
        <View style={styles.block3}>
          {/* <Text style={{ alignItems: 'flex-start', margin: 20, fontFamily: "Poppins-SemiBold", }}>Cài đặt</Text> */}
          <Card style={styles.card}>
            <TouchableOpacity onPress={handleLogout}>
              <Card.Title style={styles.card}
                title="Log out"
                subtitle="Secure your account"
                titleStyle={styles.titleText}
                left={(props) => <Avatar.Icon {...props} style={{ backgroundColor: 'transparent' }} color="#000" icon={({ color, size }) => (
                  <FontAwesome name="power-off" color={color} size={size} />
                )} />}
                right={(props) => <IconButton {...props} icon="chevron-right" />}
              />
            </TouchableOpacity>
          </Card>
        </View>
      </SafeAreaView>
    )
  else {
    return (
      <NotRegister />
    )
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    height: 80,
    width: 80,
    borderRadius: 40,
  },
  block1: {
    flex: 3,
    alignItems: 'center',

  },
  block2: {
    flex: 4,
    marginHorizontal: 10
  },
  block3: {
    flex: 3,
    marginHorizontal: 10
  },
  NavText: {
    fontSize: 19,
    // fontFamily: "Poppins-SemiBold",
    margin: 20,

  },
  titleText: {
    // fontFamily: "Poppins-SemiBold",
    fontSize: 16
  },
  name: {
    fontSize: 16,
    fontFamily: "Poppins-SemiBold",
    margin: 5
  },
  email: {
    color: '#A9A9A9',
    fontSize: 11,
    fontFamily: "Poppins_Regular"
  },
  card: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  button: {
    borderRadius: 20,
    backgroundColor: '#008000', height: 34,
    width: "40%", justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
    marginHorizontal: 10
  }
});
