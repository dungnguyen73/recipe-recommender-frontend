
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
  FlatList,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Checkbox from 'expo-checkbox';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useUpdateUserPreferenceMutation } from '@/Services';
import { useSelector } from 'react-redux';
import { UpdateUserPreferenceRequest } from '@/Types';

const { width } = Dimensions.get('window');

const userTypes: string[] = [
  'Student',
  'Office Worker',
  'Homemaker',
  'Home Cook',
  'Other',
];

const recipeOptions: string[] = [
  'Vegetarian',
  'Vegan',
  'Meat-based',
  'Gluten-free',
  'Dairy-free',
  'Keto',
  'Paleo',
  'Low-carb',
  'Desserts',
  'Quick meals (under 30 mins)',
  'Other',
];

const dietaryRestrictions: string[] = [
  'No pork',
  'No beef',
  'No shellfish',
  'Lactose intolerant',
  'Nut allergy',
  'Other',
];

export default function Survey(): JSX.Element {
  const navigation = useNavigation();
  const [selectedUserType, setSelectedUserType] = useState<Record<string, boolean>>({});
  const [selectedRecipeOptions, setSelectedRecipeOptions] = useState<Record<string, boolean>>({});
  const [selectedDietOptions, setSelectedDietOptions] = useState<Record<string, boolean>>({});
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { userData } = useSelector((state: any) => state.auth);
  const [updateUserPreference] = useUpdateUserPreferenceMutation({});

  const toggleOption = (option: string, setter: Function) => {
    setter((prev: any) => ({
      ...prev,
      [option]: !prev[option],
    }));
  };

  const handleSubmit = async () => {
    const userType = Object.entries(selectedUserType)
      .filter(([_, v]) => v)
      .map(([k]) => k).join(',');
  
    const recipes = Object.entries(selectedRecipeOptions)
      .filter(([_, v]) => v)
      .map(([k]) => k);
  
    const diets = Object.entries(selectedDietOptions)
      .filter(([_, v]) => v)
      .map(([k]) => k);
  
    console.log('User Type:', userType);
    console.log('Selected recipes:', recipes);
    console.log('Selected dietary restrictions:', diets);
  
    // send data to backend
    const payload  = {
      userType: userType,
      recipeOptions: recipes,
      dietaryRestrictions: diets,
    };
  
    updateUserPreference({ id: userData?.user?._id  , userPreference: payload, token: userData?.access_token })
      .unwrap()
      .then((response) => {
        console.log('User preferences updated successfully:', response);
      })
      .catch((error) => {
        console.error('Error updating user preferences:', error);
      });
    navigation.navigate('Main' as never);
  };

  const questions = [
    {
      id: 'q0',
      title: '1. What best describes you?',
      options: userTypes,
      selected: selectedUserType,
      toggle: (option: string) => toggleOption(option, setSelectedUserType),
    },
    {
      id: 'q1',
      title: '2. Choose the recipe types you usually cook or like',
      options: recipeOptions,
      selected: selectedRecipeOptions,
      toggle: (option: string) => toggleOption(option, setSelectedRecipeOptions),
    },
    {
      id: 'q2',
      title: '3. Any dietary restrictions or allergies?',
      options: dietaryRestrictions,
      selected: selectedDietOptions,
      toggle: (option: string) => toggleOption(option, setSelectedDietOptions),
    },
  ];

//   const renderItem = ({ item, index }: any) => (
//     <View style={styles.questionContainer}>
//       <Text style={styles.questionText}>{item.title}</Text>
//       {item.options.map((opt: string) => (
//         <View key={opt} style={styles.checkboxContainer}>
//           <Checkbox
//             value={item.selected[opt] || false}
//             onValueChange={() => item.toggle(opt)}
//           />
//           <Text style={styles.textOptions}>{opt}</Text>
//         </View>
//       ))}
//       {index === questions.length - 1 && (
//         <Pressable style={styles.button} onPress={handleSubmit}>
//           <Text style={styles.textButton}>Submit</Text>
//         </Pressable>
//       )}
//     </View>
//   );
const renderItem = ({ item, index }: any) => (
    <View style={styles.questionContainer}>
      <View style={styles.card}>
        <Text style={styles.questionText}>{item.title}</Text>
        {item.options.map((opt: string) => (
          <View key={opt} style={styles.checkboxContainer}>
            <Checkbox
              value={item.selected[opt] || false}
              onValueChange={() => item.toggle(opt)}
            />
            <Text style={styles.textOptions}>{opt}</Text>
          </View>
        ))}
        </View>
        {index === questions.length - 1 && (
          <Pressable style={styles.button} onPress={handleSubmit}>
            <Text style={styles.textButton}>Submit</Text>
          </Pressable>
        )}
      
    </View>
  );


  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerText}>
        Personalize your recipes with a short survey.
      </Text>

      <FlatList
        ref={flatListRef}
        data={questions}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onScroll={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
      />

      {/* Page Indicator */}
      <View style={styles.indicatorContainer}>
        {questions.map((_, i) => (
          <View
            key={i}
            style={[
              styles.indicatorDot,
              i === currentIndex && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fc',
  },
  headerText: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginVertical: 20,
    color: '#063970',
    marginHorizontal: 30,
  },
  questionContainer: {
    width,
    paddingHorizontal: 20,
    marginTop: '10%'
  },
  questionText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#063970',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  textOptions: {
    marginLeft: 10,
    fontSize: 16,
  },
  button: {
    marginTop: 30,
    backgroundColor: '#008000',
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
    width: '60%',
    alignSelf: 'center',
  },
  textButton: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ccc',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#008000',
    width: 10,
    height: 10,
  },
  card: {
    margin:5,
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5, 
  },
  
});
