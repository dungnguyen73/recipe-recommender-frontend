import React from 'react';
import { FlatList } from 'react-native';
import { useDispatch } from 'react-redux';
import { setSearchKey } from '@/Store/reducers';
import { RootScreens } from '..';
import { Recipe } from '@/Services';
import { CategoryCard } from '@/Components';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '@/Navigation';

interface RecipeFlatListProps {
    data: {
        id: string;
        imageUri: string;
        title: string;
      }[];
}

type HomeScreenNavigationProp = NavigationProp<RootStackParamList>;

const CategoryFlatList: React.FC<RecipeFlatListProps> = ({ data }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation<HomeScreenNavigationProp>();



  return (
     <FlatList removeClippedSubviews={false} showsHorizontalScrollIndicator={false} horizontal data={data.slice(0, 5)} keyExtractor={item => item.id} renderItem={({ item }) => (
            <CategoryCard
              onPress={() => {
                dispatch(setSearchKey({ searchKey: item.id }))
                navigation.navigate(RootScreens.SEARCHRESULT)
              }}
              imageUri={item.imageUri} title={item.title} />

          )} /> 
    // <FlatList
    //   removeClippedSubviews={false}
    //   data={data ? data.slice(0, 5) : []}
    //   keyExtractor={(item) => item.RecipeId.toString()}
    //   numColumns={2}
    //   renderItem={renderItem}
    // />
  );
};

export default CategoryFlatList;
