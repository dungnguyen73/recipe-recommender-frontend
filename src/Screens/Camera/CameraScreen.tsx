import React, { useEffect, useRef, useState} from "react";
import { View, Text, StyleSheet, Image } from "react-native";

import {Camera, CameraType, CameraView, FlashMode} from 'expo-camera'
import * as MediaLibrary from 'expo-media-library'
import { Button } from "@/Components";
import { RouteProp,useRoute } from "@react-navigation/native";
import { User } from "@/Types";

export interface ICameraProps {
  data: User | undefined;
  isLoading: boolean;
}
type CameraScreenRouteProps = {
  CAMERA: {
    authorId: string; // Assuming authorId is of type string
  };
};

export const CameraScreen = (props: ICameraProps) => {
  const { data, isLoading } = props;
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean>(false);
  const [image, setImage] = useState<string | null>(null);
  const [type, setType] = useState<CameraType>("back");
  const [flash, setFlash] = useState<FlashMode>("off");
  const cameraRef = useRef<React.ComponentRef<typeof CameraView> | null>(null);

  useEffect(() => {
    const requestPermissions = async () => {
      await MediaLibrary.requestPermissionsAsync();
      const cameraStatus = await Camera.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === 'granted');
    };

    requestPermissions();
  }, []);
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

  const saveImage = async () =>{
    if(image) {
      try{
        await MediaLibrary.createAssetAsync(image);
        alert('Picture save!')
        setImage(null);
      }catch(e){
        console.log(e);
      }
    }
  }
  if (!hasCameraPermission) {
    return <Text> No access to camera</Text>
  }

  const route = useRoute<RouteProp<CameraScreenRouteProps, 'CAMERA'>>();
  const authorId = route.params?.authorId;
  
  return (
    <View style={styles.container}>
      {!image ?
      <CameraView
      style={styles.camera}
      facing={type}
      flash={flash}
      ref={cameraRef}
    >
      <View
      style={{
        flexDirection:'row',
        justifyContent: 'space-between',
        padding: 30
      }}
      >
        <Button title="reweet" onPress={() =>{
          setType(type === "back" ? "front" : "back")
        }}></Button>
        <Button title="flash" 
        color={flash === "off" ? 'grey': '#f1f1f1'}
        onPress={() =>{
          setFlash(flash === "off" ? "on" : "off" )
        }}></Button>
      </View>
      <Button title="Take a picture" onPress={takePicture}></Button>
    </CameraView>
    :
    <Image source={{uri:image}}  style={styles.camera}/>
    }
    {/* {
      image?
      <View style={{flexDirection:'row', justifyContent:'space-between',paddingHorizontal:50}}>
        <Button title="retake" onPress={() =>setImage(null)}></Button>
        <Button title="Save" onPress={saveImage}></Button>
      </View>
      :
      
      <Button title="Take a picture" onPress={takePicture}></Button>
    } */}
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
    borderRadius: 20,
    width: '100%'
  }
});
