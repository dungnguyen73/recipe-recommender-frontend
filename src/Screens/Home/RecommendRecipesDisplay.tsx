import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';

const RecommendedRecipeDisplay = () => {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await fetch('https://recipelens-backend.vercel.app/recipes?limit=2');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      console.log(response)
      const data = await response.json();
      console.log(data.length)
      setRecipes(data);
    } catch (error) {
      setError(error.message);
    }
  };
// fetchData()

  return (
    <View>
      <View style={styles.catalogContainer}>
        <Text style={{ marginRight: '40%', fontSize: 20 }}>Có thể bạn thích</Text>
        <Text>Xem thêm</Text>
      </View>
      {recipes.map(recipe => (
        <View key={recipe._id} style={styles.recipeItem}>
          <Text>{recipe.Name}</Text>
          <Text>By: {recipe.AuthorName}</Text>
          <Text>Cook Time: {recipe.CookTime}</Text>
          {/* Add more recipe details as needed */}
        </View>
      ))}
      {/* <View>
        <Text>{recipes[0].Name}</Text>
      </View> */}
      {error && <Text>{error}</Text>}
      <Button title="Refresh" onPress={fetchData} />
    </View>
  );
};

const styles = {
  catalogContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  recipeItem: {
    marginBottom: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
};

export default RecommendedRecipeDisplay;
