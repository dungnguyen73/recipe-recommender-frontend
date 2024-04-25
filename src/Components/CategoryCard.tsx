import { View } from "native-base";
import { Pressable, PressableProps, StyleSheet, Image, Text } from "react-native";

interface CategoryCardProps extends PressableProps {
    imageUri: string;
    title?: string
}

const CategoryCard: React.FC<CategoryCardProps> = ({ imageUri, title, onPress }) => {
    return (
        <Pressable onPress={onPress}>
            <View style={styles.container}>
            <Image source={{ uri: imageUri }} style={styles.image} />
            <Text  style={styles.title}>{title}</Text>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container:{
        alignItems: 'center',
        marginHorizontal: 10,
    },
    image:{
        width: 100,
         height: 100,
         borderRadius: 10
    },
    title:{
        marginTop: 5,
        fontSize: 16,
        fontWeight: '500'
    }
})

export default CategoryCard;