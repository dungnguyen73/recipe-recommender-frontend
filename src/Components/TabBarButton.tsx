import { View, Text, Pressable, StyleSheet } from 'react-native';
import React, {JSX, useEffect} from 'react';
import AntDesign from '@expo/vector-icons/AntDesign';
import Foundation from '@expo/vector-icons/Foundation';
import { RootScreens } from '@/Screens';
import CameraButton from './CameraButton'


const TabBarButton = (props: any) => {
    const icons: Record<string, (props: any) => JSX.Element> = {
        [RootScreens.HOME]: (props) => <Foundation name="home" size={28} {...props} />,
        [RootScreens.CAMERA]: (props) => <CameraButton  {...props} />,
        [RootScreens.USERPROFILE]: (props) => <AntDesign name="user" size={28} {...props} />,
    }
    const { isFocused, label, routeName, color } = props;
    return (
        <Pressable {...props}
            style={[
                styles.container,
                routeName === RootScreens.HOME && styles.homeItem,
                routeName === RootScreens.CAMERA && styles.cameraItem,
                routeName === RootScreens.USERPROFILE && styles.profileItem,
            ]}>
            {
                icons[routeName]({
                    color
                })
            }
            {
                routeName !== RootScreens.CAMERA && (
                    <Text style={[styles.label, { color }]}>{label}</Text>
                )
            }

        </Pressable>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        maxWidth: 120,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 4,
    },
    homeItem: {
        top: 10,
        left: 20,
    },
    profileItem: {
        top: 10,
        right: 20,
    },
    cameraItem: {
        top: -10
    },
    label: {
        fontSize: 12,// Space between icon and label
    }
})
export default TabBarButton;
