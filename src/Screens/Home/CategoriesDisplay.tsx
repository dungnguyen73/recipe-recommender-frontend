import * as React from "react";
import { View, StyleSheet, Image, Text , ScrollView } from "react-native";
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from "@/Navigation";
import { Pressable, PressableProps } from "react-native";
import { RootScreens } from "..";
interface CategoryItemProps extends PressableProps {
  imageUri: string;
  title: string;
  
}
// type HomeScreenNavigationProp = NavigationProp<RootStackParamList>;
// const navigation = useNavigation<HomeScreenNavigationProp>();
function RecipeCategoriesComponent() {
  return (
    <View style={styles.componentstyle}>
      <View style={styles.heading}>
        <View >
          <Text style={styles.categorystyle}>Danh mục món ăn</Text>
        </View>
        <View>
          <Text style={styles.viewmore}>Xem thêm</Text>
        </View>
      </View>
    
        <View style={styles.view1}>
            <ScrollView horizontal style={styles.scrollView}> 
                <>
                    <CategoryItem
                    imageUri="https://www.foodiesfeed.com/wp-content/uploads/2015/05/proper-healthy-breakfast-eggs-beans-and-vegetables.jpg"
                    title="Bữa sáng" 
                    // onPress={() => {
                    //     navigation.navigate(RootScreens.SEARCHRESULT);
                    //   }
                    // }  
                    />
                    <CategoryItem
                    imageUri="https://www.foodiesfeed.com/wp-content/uploads/2021/01/korean-spicy-seafood-soup-with-king-prawns.jpg"
                    title="Bữa trưa"
                    />
                    <CategoryItem
                    imageUri="https://www.foodiesfeed.com/wp-content/uploads/2023/08/grilled-crispy-pork-with-rice.jpg"
                    title="Bữa tối"
                    />
                    <CategoryItem
                    imageUri="https://www.foodiesfeed.com/wp-content/uploads/2023/04/fresh-fruit-salad-with-mint.jpg"
                    title="Tráng miệng"
                    />
                    <CategoryItem
                    imageUri="https://www.foodiesfeed.com/wp-content/uploads/2020/04/gin-and-tonic-cocktail-with-orange-and-thyme.jpg"
                    title="Đồ uống"
                    />
                </>
            </ScrollView>
        </View>
    </View>
  );
}

function CategoryItem({ imageUri, title, onPress}: CategoryItemProps) {
  return (
    // <Pressable onPress={onPress}>
    <View style={styles.categoryItem}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
    </View>
    // </Pressable>
  );
}

const styles = StyleSheet.create({
  view1: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 19,
    paddingHorizontal: 10,
  },
  categoryItem: {
    alignItems: "center",
    marginRight: 18,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  title: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: "500",
  },
  componentstyle: {
    marginLeft: '5%',   
    marginRight: '5%' 
  },
  heading: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: 'center',
    marginTop: 21,
    paddingHorizontal:5,
    // marginRight: '25%',
    fontWeight: "bold",
  },
  categorystyle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  viewmore: {
    
  },
  scrollView: {
    marginBottom: 0,
    
  }
});

export default RecipeCategoriesComponent;
