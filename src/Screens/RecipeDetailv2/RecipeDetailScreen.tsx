import { IconButton } from "@/Components";
import { FontAwesome } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import RenderHTML from "react-native-render-html";
import { RootScreens } from "..";

interface Ingredient {
  id: number;
  aisle: string;
  image: string;
  consistency: string;
  name: string;
  nameClean: string;
  original: string;
  originalName: string;
  amount: number;
  unit: string;
  meta: string[];
  measures: {
    us: {
      amount: number;
      unitShort: string;
      unitLong: string;
    };
    metric: {
      amount: number;
      unitShort: string;
      unitLong: string;
    };
  };
}

interface Step {
  number: number;
  step: string;
  ingredients: Array<{
    id: number;
    name: string;
    localizedName: string;
    image: string;
  }>;
  equipment: Array<{
    id: number;
    name: string;
    localizedName: string;
    image: string;
  }>;
  length?: {
    number: number;
    unit: string;
  };
}

interface AnalyzedInstruction {
  name: string;
  steps: Step[];
}

interface Recipe {
  vegetarian: boolean;
  vegan: boolean;
  glutenFree: boolean;
  dairyFree: boolean;
  veryHealthy: boolean;
  cheap: boolean;
  veryPopular: boolean;
  sustainable: boolean;
  lowFodmap: boolean;
  weightWatcherSmartPoints: number;
  gaps: string;
  preparationMinutes: number | null;
  cookingMinutes: number | null;
  aggregateLikes: number;
  healthScore: number;
  creditsText: string;
  license: string;
  sourceName: string;
  pricePerServing: number;
  extendedIngredients: Ingredient[];
  id: number;
  title: string;
  readyInMinutes: number;
  servings: number;
  sourceUrl: string;
  image: string;
  imageType: string;
  summary: string;
  cuisines: string[];
  dishTypes: string[];
  diets: string[];
  occasions: string[];
  instructions: string;
  analyzedInstructions: AnalyzedInstruction[];
  originalId: number | null;
  spoonacularScore: number;
  spoonacularSourceUrl: string;
}

interface RecipeDetailScreenProps {
  recipe: Recipe;
}

const RecipeDetailScreen = ({ recipe }: RecipeDetailScreenProps) => {
  if (!recipe) return <Text>Something is wrong</Text>;
  const { width } = useWindowDimensions();

  const navigation = useNavigation();

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleGoToHomePage = () => {
    navigation.navigate(RootScreens.HOME as never);
  }

  const renderIngredient = (ingredient: Ingredient, index: number) => (
    <Text key={index} style={styles.ingredient}>
      {ingredient.amount} {ingredient.unit} {ingredient.name}
    </Text>
  );

  const renderInstruction = (step: Step, index: number) => (
    <View key={index} style={styles.instructionContainer}>
      <Image
        source={{ uri: recipe?.image ?? "" }}
        style={styles.instructionImage}
      />
      <Text style={styles.instructionText}>
        {step.number}. {step.step}
      </Text>
    </View>
  );

  // const getNutritionValue = (name: string): number => {
  //   // Assuming recipe.nutrition exists and has a 'nutrients' array with 'name' and 'amount'
  //   // This part needs to be adjusted based on actual available data
  //   return Math.round(
  //     recipe.nutrition?.nutrients.find((n) => n.name === name)?.amount || 0
  //   );
  // };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Text onPress={handleGoBack}>
            <FontAwesome name="arrow-left" size={32} />
          </Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <FontAwesome name="heart" size={32} />
        </TouchableOpacity>

        <TouchableOpacity>
        <Text onPress={handleGoToHomePage}>
          <FontAwesome name="home" size={32} />
        </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.recipeImageContainer}>
        <Image
          source={{ uri: recipe?.image ?? `` }}
          style={styles.recipeImage}
        />
      </View>

      <View style={styles.contentContainer}>
        <Text style={styles.title}>{recipe?.title}</Text>
        <RenderHTML contentWidth={width} source={{ html: recipe.summary }} />

        <View style={styles.infoContainer}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Cooking Time:</Text>
            <Text style={styles.infoValue}>{recipe.readyInMinutes} mins</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>Servings:</Text>
            <Text style={styles.infoValue}>{recipe.servings}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Ingredients</Text>
        {recipe.extendedIngredients.map(renderIngredient)}

        <Text style={styles.sectionTitle}>Instructions</Text>
        {recipe.analyzedInstructions.length > 0 ? (
          recipe.analyzedInstructions.map(instruction => instruction.steps.map(renderInstruction))
          
        ) : (
          <Text>No instructions available.</Text>
        )}

        {/* <Text style={styles.sectionTitle}>Nutritional Information</Text>
        <Text style={styles.nutritionInfo}>Calories: {getNutritionValue('Calories')}</Text>
        <Text style={styles.nutritionInfo}>Protein: {getNutritionValue('Protein')}g</Text>
        <Text style={styles.nutritionInfo}>Carbohydrates: {getNutritionValue('Carbohydrates')}g</Text>
        <Text style={styles.nutritionInfo}>Fat: {getNutritionValue('Fat')}g</Text>
        <Text style={styles.nutritionInfo}>Fiber: {getNutritionValue('Fiber')}g</Text> */}

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Save Recipe</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.rateButton}>
            <Text style={styles.rateButtonText}>Rate Recipe</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  recipeImageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 4,
    marginTop: 64,
    margin: 20,
  },
  recipeImage: {
    width: "100%",
    height: 250,
    resizeMode: "cover",
    borderRadius: 15,
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: "#666",
    marginBottom: 16,
  },
  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    marginTop: 24
  },
  infoItem: {
    alignItems: "center",
  },
  infoLabel: {
    fontSize: 14,
    color: "#666",
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "bold",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  ingredient: {
    fontSize: 16,
    marginBottom: 4,
  },
  instructionContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  instructionImage: {
    width: 80,
    height: 80,
    marginRight: 16,
    borderRadius: 8,
  },
  instructionText: {
    flex: 1,
    fontSize: 16,
  },
  nutritionInfo: {
    fontSize: 16,
    marginBottom: 4,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
  },
  saveButton: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 8,
  },
  saveButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  rateButton: {
    backgroundColor: "#f0f0f0",
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginLeft: 8,
  },
  rateButtonText: {
    color: "#000",
    textAlign: "center",
    fontWeight: "bold",
  },
});

export default RecipeDetailScreen;
