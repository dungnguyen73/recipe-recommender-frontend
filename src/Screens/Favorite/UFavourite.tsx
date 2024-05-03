import React from 'react'
import { View, Text, StyleSheet, FlatList, Pressable, Image, SafeAreaView } from "react-native";
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';

export default function UFavourite() {
    const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
    <Text style={{fontSize:20, fontWeight:'600', marginVertical: 10}}>Đăng nhập hoặc đăng ký</Text>
   <Text>để có thể thêm món ăn yêu thích vào danh sách</Text>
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
const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: '5%',
      alignItems: "center",
    justifyContent: "center",
    },
    button:{
        borderRadius: 20,
        backgroundColor: '#008000',height: 34,
        width: "40%", justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 30,
        marginHorizontal:10
      }
})
