import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading } from "native-base";
import { User } from "@/Services";
import { Camera, CameraType, FlashMode } from 'expo-camera'
import * as MediaLibrary from 'expo-media-library'
import {  CameraIcon, IconButton } from "@/Components";
import { Button } from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
export interface IOCameraProps {
    data: User | undefined;
    isLoading: boolean;
}

export const OCamera = (props: IOCameraProps) => {
    const navigation = useNavigation();
    const handlePress = () => {
        navigation.navigate(RootScreens.HOME as never); 
    };
    const { data, isLoading } = props;
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean>(false);
    const [image, setImage] = useState<string | null>(null);
    const [type, setType] = useState(CameraType.back);
    const [flash, setFlash] = useState(FlashMode.off);
    const cameraRef = useRef<Camera | null>(null);

    useEffect(() => {
        const requestPermissions = async () => {
            await MediaLibrary.requestPermissionsAsync();
            const cameraStatus = await Camera.requestCameraPermissionsAsync();
            setHasCameraPermission(cameraStatus.status === 'granted');
        };

        requestPermissions();
    }, []);
    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.All,
          allowsEditing: true,
          aspect: [4, 3],
          quality: 1,
        });
    
        console.log(result);
    
        if (!result.canceled) {
          setImage(result.assets[0].uri);
        }
      };
    
    
    const takePicture = async () => {
        if (cameraRef && cameraRef.current) {
            try {
                const data = await cameraRef.current.takePictureAsync({
                    quality: 0.1,
                    skipProcessing: true,
                    base64: true
                });
                // console.log(data);
                setImage(data.uri);
            }
            catch (e) {
                console.log(e);
            }
        }
    }
    const saveImage = async () => {
        if (image) {
            try {
                await MediaLibrary.createAssetAsync(image);
                alert('Picture save!')
                setImage(null);
            } catch (e) {
                console.log(e);
            }
        }
    }
    if (hasCameraPermission === false) {
        return <Text> No access to camera</Text>
    }
    return (
        <View style={styles.container}>
            {!image ?
                <Camera
                    style={styles.camera}
                    type={type}
                    flashMode={flash}
                    ref={cameraRef}
                >
                    <View
                        style={{
                            flex: 1,
                            justifyContent: 'space-between',
                            padding: 30,
                            marginTop: 20
                        }}
                    >
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <IconButton names="times" onPress={handlePress
                            }></IconButton>
                            <IconButton names="retweet" onPress={() => {
                                setType(type === CameraType.back ? CameraType.front : CameraType.back)
                            }}></IconButton>
                            <IconButton names="flash"
                                color={flash === FlashMode.off ? 'grey' : '#f1f1f1'}
                                onPress={() => {
                                    setFlash(flash === FlashMode.off ? FlashMode.on : FlashMode.off)
                                }}></IconButton>
                        </View>
                    </View>
                    <View style={{ alignItems: 'center', marginBottom: 60, padding: 30 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                            <IconButton names="photo" onPress={pickImage} />
                            <CameraIcon onPress={takePicture} />
                            <IconButton names="edit" onPress={() => setType(type === CameraType.back ? CameraType.front : CameraType.back)} />
                        </View>
                    </View>

                </Camera>
                :
                <Image source={{ uri: image }} style={styles.camera} />

            }
            {/* {
                image ?
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 50 }}>
                        <Button title="retake" onPress={() => setImage(null)}></Button>
                        <Button title="Save" onPress={saveImage}></Button>
                    </View>
                    :
                    <Button title="Take a picture" onPress={takePicture}></Button>
            } */}
            {image && (
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 50, marginVertical: 20, padding: 20,width: '100%'  }}>
                <Button onPress={() => setImage(null)} variant="ghost">Chụp lại</Button>
                <Button onPress={saveImage} variant="ghost">Lưu ảnh</Button>
            </View>
            
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
    camera: {
        flex: 1,
        width: '100%'
    }
});
