import * as React from "react";
import { View, StyleSheet, Image, Text , ScrollView } from "react-native";

interface CategoryItemProps {
  imageUri: string;
  title: string;
}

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
                    imageUri="https://cdn.builder.io/api/v1/image/assets/TEMP/2356e5b8c79dae7e7b46dc36bc085daea486ac3974f03f604ed6d35540cb7c94?"
                    title="Bữa sáng"
                    />
                    <CategoryItem
                    imageUri="https://cdn.builder.io/api/v1/image/assets/TEMP/f06b92e51a50e747ac50916fb718d7453db7133698d334b613bb95f697279b40?"
                    title="Bữa trưa"
                    />
                    <CategoryItem
                    imageUri="https://cdn.builder.io/api/v1/image/assets/TEMP/ed81a25ee194665c5fd658d1c6dc136568270594d2c598d22c961614926fb2b1?"
                    title="Bữa tối"
                    />
                    <CategoryItem
                    imageUri="https://media.istockphoto.com/id/1447673516/vi/anh/b%C3%A1nh-pudding-caramel-kem-v%E1%BB%9Bi-s%E1%BB%91t-caramel-trong-%C4%91%C4%A9a.jpg?s=612x612&w=is&k=20&c=_tAYeYkTn2Yh1eBBSA8Vvg8lbSpIiD0U_3D-SEUwYM0="
                    title="Tráng miệng"
                    />
                    <CategoryItem
                    imageUri="https://cdn.builder.io/api/v1/image/assets/TEMP/ca046a62429c37a5d23bb1958ac42ad182f0ee37fd489e5948612e413e1fc012?"
                    title="Đồ uống"
                    />
                </>
            </ScrollView>
        </View>
    </View>
  );
}

function CategoryItem({ imageUri, title }: CategoryItemProps) {
  return (
    <View style={styles.categoryItem}>
      <Image source={{ uri: imageUri }} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
    </View>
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
    marginRight: 16,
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
