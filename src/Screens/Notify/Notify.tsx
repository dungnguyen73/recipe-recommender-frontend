import { i18n, LocalizationKey } from "@/Localization";
import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Box, Pressable } from "native-base";
import { Recipe } from "@/Services";
import { Entypo } from '@expo/vector-icons';
import { FontAwesome } from '@expo/vector-icons';
import { useSelector } from "react-redux";
import { useNavigation } from '@react-navigation/native';
import { RootScreens } from '@/Screens';

export interface INotifyProps {
  data: Recipe | void;
  isLoading: boolean;
}


export const Notify = (props: INotifyProps) => {
  const { data, isLoading } = props;
  const { userData } = useSelector((state: any) => state.auth);
  const navigation = useNavigation();

  if( userData !== null) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="auto" />
        <View style={{ marginHorizontal: '5%' }}>
          <Text style={styles.header}>Thông báo</Text>
          <View>
            <Text style={{ marginVertical: 10, fontWeight: '600', }}>Mới nhất</Text>


            <Pressable style={styles.card}>
              <View style={styles.notifyContainer}>
                <View style={{ alignItems: 'center', justifyContent: 'center', width: 30, height: 30, backgroundColor: '#f5b4ca', borderRadius: 15 }}>
                  <Entypo name="megaphone" size={24} color="#e74927" />
                </View>
                <Text style={{ marginVertical: 2 }}>Thiết bị IOT đã sẵn sàng</Text>
                <FontAwesome name="circle" size={12} color="red" />
              </View>
            </Pressable>
            <Pressable style={styles.card}>
              <View style={styles.notifyContainer}>
                <View style={{ alignItems: 'center', justifyContent: 'center', width: 30, height: 30, backgroundColor: '#f5b4ca', borderRadius: 15 }}>
                  <Entypo name="megaphone" size={24} color="#e74927" />
                </View>
                <Text style={{ marginVertical: 2 }}>Thiết bị IOT đã sẵn sàng</Text>
                <FontAwesome name="circle" size={12} color="red" />
              </View>
            </Pressable>
            <Pressable style={styles.card}>
              <View style={styles.notifyContainer}>
                <View style={{ alignItems: 'center', justifyContent: 'center', width: 30, height: 30, backgroundColor: '#f5b4ca', borderRadius: 15 }}>
                  <Entypo name="megaphone" size={24} color="#e74927" />
                </View>
                <Text style={{ marginVertical: 2 }}>Thiết bị IOT đã sẵn sàng</Text>
                <FontAwesome name="circle" size={12} color="red" />
              </View>
            </Pressable>
            <Pressable style={styles.card}>
              <View style={styles.notifyContainer}>
                <View style={{ alignItems: 'center', justifyContent: 'center', width: 30, height: 30, backgroundColor: '#f5b4ca', borderRadius: 15 }}>
                  <Entypo name="megaphone" size={24} color="#e74927" />
                </View>
                <Text style={{ marginVertical: 2 }}>Bạn đã thêm vào món ăn yêu thích</Text>
                <FontAwesome name="circle" size={12} color="red" />
              </View>
            </Pressable>
            <Text style={{ marginVertical: 10, fontWeight: '600', }}>Hôm qua</Text>
            <Pressable style={styles.card}>
              <View style={styles.notifyContainer}>
                <View style={{ alignItems: 'center', justifyContent: 'center', width: 30, height: 30, backgroundColor: '#f5b4ca', borderRadius: 15 }}>
                  <Entypo name="megaphone" size={24} color="#e74927" />
                </View>
                <Text style={{ marginVertical: 2 }}>Bạn đã thêm vào món ăn yêu thích</Text>
                <FontAwesome name="circle" size={12} color="red" />
              </View>
            </Pressable>
            <Pressable style={styles.card}>
              <View style={styles.notifyContainer}>
                <View style={{ alignItems: 'center', justifyContent: 'center', width: 30, height: 30, backgroundColor: '#f5b4ca', borderRadius: 15 }}>
                  <Entypo name="megaphone" size={24} color="#e74927" />
                </View>
                <Text style={{ marginVertical: 2 }}>Bạn đã thêm vào món ăn yêu thích</Text>
                <FontAwesome name="circle" size={12} color="red" />
              </View>
            </Pressable>
            <Pressable style={styles.card}>
              <View style={styles.notifyContainer}>
                <View style={{ alignItems: 'center', justifyContent: 'center', width: 30, height: 30, backgroundColor: '#F0EAE8', borderRadius: 15 }}>
                  <Entypo name="heart" size={24} color="#6C6B6A" />
                </View>
                <Text style={{ marginVertical: 2 }}>Bạn xoá khỏi món ăn yêu thích</Text>
                <FontAwesome name="circle" size={12} color="#6C6B6A" />
              </View>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  } else {
    return(
      <SafeAreaView style={styles.UContainer}>
        <Text style={{fontSize:20, fontWeight:'600', marginVertical: 10}}>Đăng nhập hoặc đăng ký</Text>
        <Text>để có thể sử dụng tính năng xem thông báo</Text>
        <View style={{flexDirection:'row', paddingHorizontal:20}}>
          <Pressable style={styles.button} onPress={()=>{navigation.navigate(RootScreens.LOGIN as never)}}>
            <Text style={{color: '#fff',fontWeight:'600',}}>Đăng nhập</Text>
          </Pressable>
          <Pressable style={styles.button} onPress={()=>{navigation.navigate(RootScreens.REGISTER as never)}}>
            <Text style={{color: '#fff',fontWeight:'600',}}>Đăng ký</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    )
  }
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    // alignItems: "center",
    // justifyContent: "center",
  },
  UContainer: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  header: {
    marginTop: 45,
    fontSize: 18,
    fontWeight: '600',
  },
  notifyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: '5%'
  },
  card: {
    marginVertical: 10,
  },
  button:{
    borderRadius: 20,
    backgroundColor: '#008000',height: 34,
    width: "40%", justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
    marginHorizontal:10
  }
});



