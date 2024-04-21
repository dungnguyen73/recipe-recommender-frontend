import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Pressable, Image, Platform } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading } from "native-base";
// import { User } from "@/Services";
import { Camera, CameraType, FlashMode } from 'expo-camera'
import * as MediaLibrary from 'expo-media-library'
import { CameraIcon, IconButton } from "@/Components";
import { Button } from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { Dimensions } from 'react-native';

export interface IOCameraProps {
   // data: User | undefined;
    isLoading: boolean;
}
interface RealRatios {
    [key: string]: number;
}
interface distances {
    [key: string]: number;
}
export const OCamera = (props: IOCameraProps) => {
    const navigation = useNavigation();
    const handlePress = () => {
        navigation.navigate(RootScreens.HOME as never);
    };
   // const { data, isLoading } = props;
    const [camera, setCamera] = useState<Camera | null>(null);
    const [hasCameraPermission, setHasCameraPermission] = useState<boolean>(false);
    const [image, setImage] = useState<string | null>(null);
    const [type, setType] = useState(CameraType.back);
    const [flash, setFlash] = useState(FlashMode.off);
    const cameraRef = useRef<Camera | null>(null);

    const { height, width } = Dimensions.get('window');
    const screenRatio = height / width;
    const [isRatioSet, setIsRatioSet] = useState(false);
    const [imagePadding, setImagePadding] = useState(0);
    const [ratio, setRatio] = useState('4:3');
   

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



    const prepareRatio = async () => {
        let desiredRatio = '4:3'; // Start with the system default

        // this issue only affects Android
        if (camera) {
            const ratios = await camera.getSupportedRatiosAsync();
            let distances: distances = {};
            let realRatios: RealRatios = {};
            let minDistance: string | null = null;
            for (const ratio of ratios) {
                const parts = ratio.split(':');
                const realRatio = parseInt(parts[0]) / parseInt(parts[1]);
                realRatios[ratio] = realRatio;
                const distance = screenRatio - realRatio;
                distances[ratio] = distance;
                // if (minDistance == '') {
                //     minDistance = ratio;
                // } else {
                //     if (distance >= 0 && distance < distances[minDistance]) {
                //         minDistance = ratio;
                //     }
                // }
                if (minDistance === null || (distance >= 0 && distance < distances[minDistance])) {
                    minDistance = ratio;
                }
            }
            // set the best match
            if (minDistance !== null)
                desiredRatio = minDistance;
            const remainder = Math.floor(
                (height - realRatios[desiredRatio] * width) / 2
            );
            setImagePadding(remainder);
            setRatio(desiredRatio);
            setIsRatioSet(true);

            // calculate the difference between the camera width and the screen height
        }

    };
    // acess the supported ratios
    const setCameraReady = async () => {
        if (!isRatioSet) {
            await prepareRatio();
        }
    };

    return (
        <View style={styles.container}>
            {!image ?
                <Camera
                onCameraReady={setCameraReady}
                ratio={ratio}
                    style={[styles.camera,{marginTop: imagePadding, marginBottom: imagePadding}]}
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
                                color={flash === FlashMode.off ? 'grey' : '#000'}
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
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 50, marginVertical: 20, padding: 20, width: '100%' }}>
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
        height: 200,
        width: 150,
        marginTop:20
    }
});
