import { i18n, LocalizationKey } from "@/Localization";
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList, Touchable, TouchableOpacity, Pressable,
  ScrollView, Keyboard, TextInput,
  TouchableWithoutFeedback
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { HStack, Spinner, Heading, Button, InputRightAddon, InputGroup, Box } from "native-base";
import { Recipe } from "@/Services";
import { RootScreens } from "..";
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from "@/Navigation";
import { setSearchKey, setUser } from "@/Store/reducers";
import { SafeAreaView } from "react-native-safe-area-context";
import { Input, Stack, Icon } from "native-base";
import { MaterialIcons } from "@expo/vector-icons";
import { CardRecipe } from "@/Components";
import { useDispatch } from "react-redux";
import { CategoryCard } from "@/Components";
import { MaterialCommunityIcons } from '@expo/vector-icons';

type HomeScreenNavigationProp = NavigationProp<RootStackParamList>;

export const SearchBar = () => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const dispatch = useDispatch();
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const handleSearch = () => {
    console.log('Searching for: ', searchKeyword);
    dispatch(setSearchKey({ searchKey: searchKeyword }));
    navigation.navigate(RootScreens.SEARCHRESULT);
  };

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <View style = {[
        styles.SearchBarContainer
    ]}>
        <View
            style={[
            styles.searchBar,
            isFocused ? styles.searchBar__clicked : styles.searchBar__unclicked,
            ]}
        >
            <MaterialIcons name="search" size={24} color="gray" />
            <TextInput
            style={styles.input}
            placeholder="Search..."
            value={searchKeyword}
            onChangeText={setSearchKeyword}
            onFocus={handleFocus}
            onBlur={handleBlur}
            onSubmitEditing={handleSearch}
            />
            {isFocused && (
            <TouchableOpacity onPress={handleSearch}>
                <MaterialIcons size={24} color="gray" />
            </TouchableOpacity>
            )}
            {/* {isFocused && (
            <View>
            <Button
                title="Cancel"
                onPress={() => {
                Keyboard.dismiss();
                setIsFocused(false);
                }}
            ></Button>
            </View>
        )} */}

            
            
        </View>
        {isFocused && (
            <View>
            <Button
                
                onPress={() => {
                Keyboard.dismiss();
                setIsFocused(false);
                }}
            >Cancel</Button>
            </View>
        )}
    </View>

    
    );
};

const styles = StyleSheet.create({
  SearchBarContainer: {
    // marginLeft: '5%',
    marginRight: '5%',
    display: "flex",
    flexDirection: 'row',
    alignItems: 'center',
    
  },
  searchBar: {
    display: "flex",
    padding: 10,
    flexDirection: 'row',
    width: '95%',
    backgroundColor: '#d9dbda',
    borderRadius: 15,
    alignItems: 'center',
    
  },
  searchBar__clicked: {
    padding: 10,
    flexDirection: 'row',
    width: '80%',
    backgroundColor: '#d9dbda',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginRight: 10,
  },
  searchBar__unclicked: {
    padding: 10,
    flexDirection: "row",
    width: "100%",
    backgroundColor: "#d9dbda",
    borderRadius: 15,
    alignItems: "center",
  },
  input: {
    flex: 1,
    marginHorizontal: 10,
  },
});
