import { Pressable, PressableProps, StyleSheet, View } from "react-native";
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';

interface CameraIconProps extends PressableProps {
    color?: string;

}

const CameraIcon: React.FC<CameraIconProps> = ({onPress}) => {
  
    return (
        <Pressable  onPress={onPress}>
            <View style={[styles.container,]}>
                <View style={styles.circle}></View>
            </View>
        </Pressable>
    );
};
const styles = StyleSheet.create({
    container: {
        width: 70,
        height: 70,
        backgroundColor: 'transparent',
        borderRadius: 35,
        borderColor: '#fff',
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    circle: {
        width: 50,
        height: 50,
        backgroundColor: '#fff',
        borderRadius: 25,
    },
    
})
export default CameraIcon;