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
                <Pressable onPress={() => { navigation.navigate(RootScreens.HOME as never)}} >
                    <FontAwesome name="arrow-left" size={24} />
                </Pressable>
                <Text style={{ fontSize: 18 }}>Tài khoản của tôi</Text>
                <Pressable onPress={() => { }} >

                </Pressable>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 40, marginVertical: 25 }}>
                <Image source={logo} style={styles.avatar} />
                <Button variant="ghost"> Edit Profile</Button>
            </View>
            <View style={{ marginVertical: 20 ,marginHorizontal: 10}}>
                <Text>Name: </Text>
                <Text>Email: </Text>
            </View>
            <View style={{ marginVertical: 20,alignItems: "center",  }}>
                <Text>Thông tin sức khoẻ (Chỉ số BMI)</Text>
               
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginVertical: 10 }}>
                    <Stack space={4} w="45%" alignItems="center">
                    <Input placeholder="chiều cao" size="lg"></Input>
                    </Stack>
                    <Stack space={4} w="45%" alignItems="center">
                    <Input placeholder="cân nặng" size="lg"></Input>
                    </Stack>
                   
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginVertical: 20 }}>
                    <Stack space={4} w="45%" alignItems="center">
                    <Input placeholder="Tuổi" size="lg"></Input>
                    </Stack>
                   <Text>Từ 2-120</Text>
                   
                </View >
                <View style={{ marginHorizontal: 10, }}>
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
    },
});
