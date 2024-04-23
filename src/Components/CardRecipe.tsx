import { LinearGradient } from "expo-linear-gradient";
import { View, StyleSheet, ImageBackground , Text, Dimensions} from "react-native";
import { Pressable, PressableProps } from "react-native";
import { IconButtonProps } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

interface CardRecipeProps extends PressableProps {
    name?: string,
    link?: string
}

function checkImageLink(link: string){
    if (!link) return ""
    if (link === "character(0)"){
        link = "https://img.sndimg.com/food/image/upload/w_555,h_416,c_fit,fl_progressive,q_95/v1/img/recipes/54/12/12/GYTjm2vrT4eXIxEV7GjV_Finished-Cookies-4.jpg";
    }
    else{
        let imagesstr = link.toString();
        if(imagesstr[0] != 'c'){
            link  = imagesstr.slice(1,-1)
        }
        else{
            let imagesList = imagesstr.slice(2,-2).split(', ')
            link = imagesList[0]
        }
        
    }
   
    
    return link;
}

const widthCard = Dimensions.get('screen').width /2 -10;
const CardRecipe: React.FC<CardRecipeProps> = ({ name, onPress , link}) => {
    link = checkImageLink(link);
    return (
        <Pressable onPress={onPress}>
               <View style={styles.container}>
               <ImageBackground
                   
                    source={{ uri: link }}
                    resizeMode="cover"
                    style={styles.cardImage}
                >
                    <View style={{ flex: 1, justifyContent: 'flex-end', alignItems:'center' }}>
                        <LinearGradient colors={['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 1)']} style={[styles.gradient]}>
                            <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1, }}>
                                <Text style={{ color: 'white', padding: 5,alignItems:'center', }}>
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
      margin:2
    },
    cardImage: {
        height: 200,
        width:widthCard,
        borderRadius: 10,
        overflow: 'hidden',
        
    },
    gradient: {
        //flexWrap: "wrap",
        // ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems:'center',
         height: 60,
         width:200
    },
})
export default CardRecipe;