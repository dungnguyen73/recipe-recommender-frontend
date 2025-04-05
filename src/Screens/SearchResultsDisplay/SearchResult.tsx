import { i18n, LocalizationKey } from "@/Localization";
import React, { useState } from "react";
import { View, Text, StyleSheet, ImageBackground, Dimensions, Pressable, FlatList, ActivityIndicator, Image } from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Icon, Box, Button } from "native-base";
import { Recipe } from "@/Types";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconButton } from "@/Components";
import { FontAwesome } from '@expo/vector-icons';
import { SimpleLineIcons } from '@expo/vector-icons';
import { RootScreens } from '@/Screens';
import { useNavigation } from '@react-navigation/native';
import { CardRecipe } from "@/Components";
import { useDispatch } from "react-redux";
import { setRecipe } from "@/Store/reducers";
import { useTypedSelector } from "@/Store";

export interface SearchResultProp {
  data: Recipe | any;
  isLoading: boolean;
  isLoadingMore: boolean;
  loadMore: () => void;

}

export const SearchResult = (props: SearchResultProp) => {
  const { data, isLoading, loadMore, isLoadingMore } = props;
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const handlePress = () => {
    navigation.navigate(RootScreens.HOME as never);
  }
  const searchkey = useTypedSelector(state => state.home.searchKey);
  let isfound = (!data || data.length == 0) ? false : true

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginVertical: 10 }}>
        <Pressable onPress={handlePress} >
          <FontAwesome name="arrow-left" size={24} />
        </Pressable>
        <Text style={{ fontSize: 18, fontWeight: '600' }}>
          {!searchkey ? "You May Like" : searchkey}
        </Text>
        <Pressable>
        <FontAwesome name="home" size={24} />
        </Pressable>
      </View>
      {isLoading ? (
        <SafeAreaView style={styles.loadingindicator}>
          <ActivityIndicator size="large" color="#e00f0f" />
          <Text>Loading...</Text>
        </SafeAreaView>
      ) : (
        <View style={styles.recommedRecipe}>
          {!isfound ? (
            <SafeAreaView style={styles.notFound}>
              <View style={styles.notFoundContainer}>
                <Image source={require('../../../assets/cooking.gif')} style={styles.notFoundImage} />
              </View>
              <Text style={styles.notFoundText}>Oops! Try using different keywords or explore popular recipes! </Text>
            </SafeAreaView>
          ) : (
            <FlatList
              data={data}
              keyExtractor={item => item.RecipeId.toString()}
              numColumns={2}
              renderItem={({ item }) => (
                <CardRecipe
                  onPress={() => {
                    dispatch(setRecipe({ recipeId: item?.RecipeId }));
                    navigation.navigate(RootScreens.DETAIL as never);
                  }}
                  recipeId={item.RecipeId}
                  name={item.title}
                  link={item.image_url}
                />
              )}
              onEndReached={loadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={isLoadingMore ? <ActivityIndicator size="small" color="#0000ff" /> : null}
            />
          )}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  recommedRecipe: {
    marginHorizontal: '5%',
    marginVertical: 25,
  },
  loadingindicator: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundContainer: {
    // flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    // marginTop: 50,
    // marginBottom: 50,
    // backgroundColor: '#00f0f0'

  },
  notFoundImage: {
    width: 150,
    height: 150,

  },
  notFoundText: {
    marginTop: 20,
    fontSize: 18,
    color: '#555',
    textAlign: 'center',
    fontWeight: '500',
  },
  notFound: {
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: -72,
  }
});
