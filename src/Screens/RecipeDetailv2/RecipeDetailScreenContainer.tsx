import { RootStackParamList } from '@/Navigation';
import { useGetRecipeInformationQuery } from '@/Services'
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootScreens } from '..';
import RecipeDetailScreen from './RecipeDetailScreen'
import { View, ActivityIndicator, Text, StyleSheet } from "react-native";

interface RecipeDetailScreenContainerProps {
    recipeId: number
}
type RecipeDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  RootScreens.DETAILv2
>;

type RecipeDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  RootScreens.DETAILv2
>;

type Props = {
  navigation: RecipeDetailScreenNavigationProp;
  route: RecipeDetailScreenRouteProp;
};

export const RecipeDetailScreenContainer: React.FC<Props> = ({ route }) => {
    const { recipeId } = route.params;
    const { data: recipeData, isLoading, error } = useGetRecipeInformationQuery(
      { id: recipeId },
      { refetchOnMountOrArgChange: true }
    );
      console.log(recipeData);
    
    // Show loading spinner while data is being fetched
    if (isLoading) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      );
    }
  
    // Show error message if something goes wrong
    if (error) {
      return <Text>Something went wrong! Please try again.</Text>;
    }
    // console.log
    // Render recipe detail screen if data is fetched successfully
    return  <RecipeDetailScreen recipe={recipeData} />;
  }