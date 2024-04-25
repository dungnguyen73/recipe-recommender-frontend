import { i18n, LocalizationKey } from "@/Localization";
import React from "react";
import { View, Text, StyleSheet, Image,TouchableOpacity } from "react-native";
// import { User } from "@/Services";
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
export interface IUserProfileProps {
  // data: User | undefined;
  // isLoading: boolean;
}

export const UserProfile = (props: IUserProfileProps) => {
  const navigation = useNavigation();
  const [fontsLoaded] = useFonts({
    // "Raleway-Bold": Raleway_Bold,
    "Poppins_Regular": Poppins_Regular,
    "Poppins-SemiBold": Poppins_SemiBold,
  });
  if (!fontsLoaded) {
    return (
      <Text>Loading...</Text>
    );
  }
  
 //const { data, isLoading } = props;
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.block1}>
        <Text style={styles.NavText}>Profile</Text>
        <Image source={logo} style={styles.avatar} />
        <Text style={styles.name}>Name</Text>
        <Text style={styles.email}>@email</Text>
      </View>
      <View style={styles.block2}>
        <Card style={styles.card}>
         <TouchableOpacity onPress={() => navigation.navigate(RootScreens.PROFILE as never)}>
         <Card.Title style={styles.card} title="Tài khoản của tôi" subtitle="Cập nhật tài khoản"
            titleStyle={styles.titleText}
            left={(props) => <Avatar.Icon {...props} style={{ backgroundColor: 'transparent'}} color="#000" icon={({ color, size }) => (
              <FontAwesome  name="user-circle-o" color={color} size={size} />
            )} />}
            right={(props) => <IconButton {...props} icon="chevron-right" onPress={() => { }} />}
          />
         </TouchableOpacity>
          <TouchableOpacity>
          <Card.Title title="Hệ thống Iot" subtitle="Cập nhật dữ liệu, cảnh báo"
            titleStyle={styles.titleText}
            left={(props) => <Avatar.Icon {...props} style={{ backgroundColor: 'transparent'}} color="#000"  icon={({ color, size }) => (
              <Image 
                source={IotIcon}
                style={{ width: size, height: size, tintColor: color }} 
              />
            )} />}
            right={(props) => <IconButton {...props} icon="chevron-right" onPress={() => { }} />}
          />
          </TouchableOpacity>
         <TouchableOpacity>
         <Card.Title title="Đăng xuất" subtitle="Bảo mật tài khoản an toàn"
            titleStyle={styles.titleText}
            left={(props) => <Avatar.Icon {...props} style={{ backgroundColor: 'transparent'}} color="#000" icon={({ color, size }) => (
              <FontAwesome  name="power-off" color={color} size={size} />
            )} />}
            right={(props) => <IconButton {...props} icon="chevron-right" onPress={() => { }} />}
          />
         </TouchableOpacity>
        </Card>
      </View>
      <View style={styles.block3}>
        <Text style={{ alignItems: 'flex-start', margin: 20 , fontFamily: "Poppins-SemiBold",}}>Cài đặt</Text>
        <Card style={styles.card}>
          <Card.Title style={styles.card} title="Hỗ trợ"
            titleStyle={styles.titleText}
            left={(props) => <Avatar.Icon {...props} style={{ backgroundColor: 'transparent'}} color="#000" icon={({ color, size }) => (
              <Ionicons  name="settings" color={color} size={size} />
            )} />}
            right={(props) => <IconButton {...props} icon="chevron-right" onPress={() => { }} />}
          />
          <TouchableOpacity>
            <Card.Title title="Thông tin App"
              titleStyle={styles.titleText}
              left={(props) => <Avatar.Icon {...props} style={{ backgroundColor: 'transparent'}} color="#000" icon={({ color, size }) => (
                <Ionicons  name="apps-sharp" color={color} size={size} />
              )} />}
             
              right={(props) => <IconButton {...props} icon="chevron-right" />}
            />
          </TouchableOpacity>


        </Card>
      </View>
    </SafeAreaView>
  );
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
    flex: 3,
    marginHorizontal: 10
  },
  block3: {
    flex: 3,
    marginHorizontal: 10
  },
  NavText: {
    fontSize: 19,
    fontFamily: "Poppins-SemiBold",
    margin: 20
  },
  titleText: {
    fontFamily: "Poppins-SemiBold",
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
  }
});
