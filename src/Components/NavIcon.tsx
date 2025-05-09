import React from "react";
import { View, Text,Pressable ,PressableProps, StyleSheet,Dimensions} from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import FontAwesome from '@expo/vector-icons/FontAwesome';
interface FeatureIconProps extends PressableProps{
    color: string,
    nameIcon: keyof typeof FontAwesome.glyphMap;
    nameFeature : string,
}
const { width } = Dimensions.get('window');

const NavIcon: React.FC<FeatureIconProps> = ({color, nameIcon,nameFeature, onPress}) =>{
    return (
        <View style={{alignItems :'center',}}>
        <Pressable style={styles.container} onPress={onPress}>
            <FontAwesome name={nameIcon} size={(width - 80)/10} color={color} />
        </Pressable>
        <Text style={styles.text}>{nameFeature}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: '#fff',
        height: (width - 80)/5 ,
        width: (width - 80)/5,
        borderColor: 'gray',
        borderRadius : 15,
        alignItems :'center',
        justifyContent: 'center'
    },
    text:{
        marginTop: 5,
        fontSize: 12,
        color: '#333',
        textAlign: 'center',
    }
})
export default NavIcon;