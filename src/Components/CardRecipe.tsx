import { LinearGradient } from "expo-linear-gradient";
import { View, StyleSheet, ImageBackground, Text, Dimensions } from "react-native";
import { Pressable, PressableProps } from "react-native";
import { IconButtonProps } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { checkImageLink } from "@/Services/recipe/index"
import IconButton from "./IconButton";
interface CardRecipeProps extends PressableProps {
    name?: string,
    link?: string
}



const widthCard = Dimensions.get('screen').width / 2 - Dimensions.get('screen').width * 0.06;
const CardRecipe: React.FC<CardRecipeProps> = ({ name, onPress, link }) => {
    link = checkImageLink(link);
    // console.log(link)
    return (
        <Pressable onPress={onPress}>
            <View style={styles.container}>
                <ImageBackground
                    source={{ uri: link }}
                    resizeMode="cover"
                    style={styles.cardImage}
                >
                    <View style={{justifyContent:'flex-end', flexDirection:'row', margin:5}}>
                        <IconButton names="heart" />
                    </View>
                    <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>

                        <LinearGradient colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 1)']} style={[styles.gradient]}>
                            <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, }}>
                                <Text style={{ color: 'white', padding: 5, alignItems: 'center', }}>
                                    {name}
                                </Text>
                            </View>
                        </LinearGradient>
                    </View>
                </ImageBackground>
            </View>

        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        margin: 2
    },
    cardImage: {
        height: 200,
        width: widthCard,
        borderRadius: 10,
        overflow: 'hidden',

    },
    gradient: {
        //flexWrap: "wrap",
        // ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        height: 60,
        width: 190
    },
})
export default CardRecipe;