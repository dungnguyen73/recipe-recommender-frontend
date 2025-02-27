import { Pressable, PressableProps, StyleSheet, View } from "react-native";
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient";
interface IconButtonProps extends PressableProps {
    color?: string;
    names?: string;
    widthButton?: number;
    widthIcon?: number;
    colorRadient?: string[];
}

const IconButton: React.FC<IconButtonProps> = ({names, color,widthButton=50,widthIcon=24,colorRadient=['#263238', '#263238'], onPress}) => {
    return (
        <Pressable onPress={onPress}>
            <LinearGradient colors={colorRadient} style={[styles.gradient,{width: widthButton,height: widthButton,borderRadius: widthButton/2,}]}>
                <View style={styles.container}>
                    {names ? <FontAwesome name={names as any} size={widthIcon} color={color as any} /> : null}
                </View>
            </LinearGradient>
        </Pressable>
    );
};
const styles = StyleSheet.create({
    gradient: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
})
export default IconButton;