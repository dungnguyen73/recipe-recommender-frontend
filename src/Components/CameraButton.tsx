import { Pressable, PressableProps, StyleSheet, View } from "react-native";
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';

interface CameraButtonProps extends PressableProps {
    color?: string;
}

const CameraButton: React.FC<CameraButtonProps> = () => {
    const navigation = useNavigation();
    const handlePress = () => {
        navigation.navigate(RootScreens.OCAMERA as never); 
    };
    return (
        <Pressable onPress={handlePress}>
            <View style={[styles.container,]}>
                <View style={styles.circle}></View>
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    container: {
        width: 60,
        height: 60,
        backgroundColor: 'transparent',
        borderRadius: 30,
        borderColor: '#fff',
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    circle: {
        width: 42,
        height: 42,
        backgroundColor: '#fff',
        borderRadius: 21,
    },
});

export default CameraButton;
