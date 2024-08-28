import { i18n, LocalizationKey } from "@/Localization";
import React from "react";
import { View, Text, StyleSheet, Image, SafeAreaView, Pressable } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Button, Input, Stack } from "native-base";
import { Recipe } from "@/Services";
import logo from "assets/Logo.png";
import { FontAwesome } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
export interface IProfileDetailProps {
    data: Recipe | void;
    isLoading: boolean;
}

export const ProfileDetail = (props: IProfileDetailProps) => {
    const { data, isLoading } = props;
    const navigation = useNavigation();
    return (
        <SafeAreaView style={styles.container}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginVertical: 10 }}>
                <Pressable onPress={() => { navigation.navigate(RootScreens.HOME as never) }} >
                    <FontAwesome name="arrow-left" size={24} />
                </Pressable>
                <Text style={{ fontSize: 18 }}>Tài khoản của tôi</Text>
                <Pressable onPress={() => { }} >

                </Pressable>
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center', marginVertical: 20 }}>
                <Image source={logo} style={styles.avatar} />
                <Button variant="ghost">Chỉnh sửa</Button>
            </View>
            <View style={{ marginHorizontal: '5%' }}>
               <View style={{ marginVertical: 10 }}>
               <Text style={{ marginVertical: 20 }}>Họ và Tên: </Text>
                <Stack space={4} w="100%" alignItems="center">
                    <Input size="lg"></Input>
                </Stack>
               </View>
                <Text style={{ marginVertical: 10 }}>Email: </Text>
                <Stack space={4} w="100%" alignItems="center">
                    <Input  size="lg"></Input>
                </Stack>
            </View>
            <View style={{ marginVertical: 20, alignItems: "center", }}>
                <Text style={{ marginTop: 25, fontSize:18, fontWeight:'600' }}>Thông tin sức khoẻ (Chỉ số BMI)</Text>

            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: '5%', marginVertical: 10 }}>
                
                <Stack space={4} w="45%" alignItems='flex-start'>
                <Text style={{ marginVertical: 0 }}>Chiều cao </Text>
                    <Input placeholder="chiều cao" size="lg"></Input>
                </Stack>
                <Stack space={4} w="45%" alignItems='flex-start'>
                <Text style={{ marginVertical: 0 }}>Cân nặng </Text>
                    <Input placeholder="cân nặng" size="lg"></Input>
                </Stack>

            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: '5%', marginVertical: 20 }}>
            <Stack space={4} w="45%" alignItems='flex-start'>
                <Text style={{ marginVertical: 0 }}>Tuổi </Text>
                    <Input placeholder="Tuổi" size="lg"></Input>
                </Stack>
                <Text style={{ marginTop: 40 }}>Từ 2-120</Text>

            </View >
            <View style={{ marginHorizontal: '5%', }}>
                <Text>Giới tính</Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 80, marginVertical: 20 }}>
                <Text>Nam</Text>
                <Text>Nữ</Text>

            </View >
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        // alignItems: "center",
        // justifyContent: "center",
    },
    avatar: {
        height: 80,
        width: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center'
    },
});
