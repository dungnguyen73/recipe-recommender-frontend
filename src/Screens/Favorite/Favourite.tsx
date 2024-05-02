import React from "react";
import { View, Text, StyleSheet, FlatList, Pressable, Image, SafeAreaView } from "react-native";
import { Recipe, } from "@/Services";
import { FontAwesome } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
import { checkImageLink, convertTotalTime } from "@/Services"

export interface IFavouriteProps {
  data: Recipe[];
}

export const Favourite = (props: IFavouriteProps) => {

  const { data } = props;

  const navigation = useNavigation();
  let image = "https://picsum.photos/700";
  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>
        <Pressable onPress={() => {navigation.navigate(RootScreens.HOME as never);}} >
          <FontAwesome name="arrow-left" size={24} />
        </Pressable>
        <Text style={{ fontSize: 18, fontWeight: '600', }}>Danh mục yêu thích</Text>
        <Pressable onPress={() => {}} >
          {/* <SimpleLineIcons name="options-vertical" size={24} /> */}
        </Pressable>
      </View>
      <FlatList
        data={data}
        renderItem={({item, index}) => {
          if (item !== undefined) {
            image = item.Images;
            image = checkImageLink(image);
          }
          const totaltime = convertTotalTime(item.TotalTime);
          return (
            <Pressable
              onPress={() => {}}
              style={styles.cardBox}
              key={item.id}>
              <Image source={{uri: image}} style={styles.img} />
              <View style={styles.footer}>
                <Text style={styles.title}>{item.Name}</Text>
                <Text style={styles.price}>{totaltime}</Text>
              </View>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: '5%',
  },
  img: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  price: {
    fontSize: 14,
    marginTop: 10,
  },
  cardBox: {
    marginHorizontal: '5%',
    marginBottom: 30,
    paddingBottom: 20,
    borderRadius: 20,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  button:{
    borderRadius: 20,
    backgroundColor: '#008000',height: 34,
    width: "40%", justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 30,
    marginHorizontal:10
  }
});
