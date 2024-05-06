import { Pressable, PressableProps, StyleSheet, View } from "react-native";
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from "expo-linear-gradient";
interface IconButtonProps extends PressableProps {
    color?: string;
    names?: string;
}

const IconButton: React.FC<IconButtonProps> = ({names, color, onPress}) => {
    return (
        <Pressable onPress={onPress}>
            <LinearGradient colors={['#263238', '#263238']} style={styles.gradient}>
                <View style={styles.container}>
                    {names ? <FontAwesome name={names as any} size={24} color={color as any} /> : null}
                </View>
            </LinearGradient>
        </Pressable>
    );
};
const styles = StyleSheet.create({
    gradient: {
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        height: 50,
    },
    container: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
})
export default IconButton;