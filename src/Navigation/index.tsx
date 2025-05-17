import React, { useEffect, useState } from "react";
import { StatusBar } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Onboarding_0 } from "@/Screens/Onboarding_0"
import { Onboarding_list } from "@/Screens/Onboarding_1";
import { RootScreens } from "@/Screens";
import { MainNavigator } from "./Main";
import { OCameraContainer } from "@/Screens/OpenCamera";
import { HomeDetailContainer } from "@/Screens/HomeDetails";
import { RecipeDetailAllContainer } from "@/Screens/RecipeDetailAll";
import { ProfileDetailContainer } from "@/Screens/ProfileDetail";
import { SearchResultContainer } from "@/Screens/SearchResultsDisplay";
import { SearchInputContainer } from "@/Screens/SearchInput";
import { AuthenContainer } from "@/Screens/Authen";
import { LoginContainer } from "@/Screens/Login";
import { RegisterContainer } from "@/Screens/Register";
import { IoTDashboardContainer } from "@/Screens/IoTDashboard";
import { RecipeDetailScreenContainer } from "@/Screens/RecipeDetailv2";
import { FavouriteContainer } from "@/Screens/Favorite/FavouriteContainer";
import { InsertIngredientsContainer } from "@/Screens/InsertIngredients/InsertIngredientsContainer";
import { useSelector, useDispatch } from "react-redux";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { setUserData } from "@/Store/reducers";
import { useLazyGetUserQuery } from "@/Services";
import { SurveyContainer } from "@/Screens/Survey";

export type RootStackParamList = {
  [RootScreens.MAIN]: undefined;
  [RootScreens.WELCOME]: undefined;
  [RootScreens.ONBOARDING_0]: undefined;
  [RootScreens.ONBOARDING_1]: undefined;
  [RootScreens.ONBOARDING_2]: undefined;
  [RootScreens.ONBOARDING_LIST]: undefined;
  [RootScreens.OCAMERA]: {authorId: string};
  [RootScreens.DETAIL]: {authorId: number};
  [RootScreens.DETAILALL]: undefined;
  [RootScreens.PROFILE]: undefined;
  [RootScreens.SEARCHRESULT]: undefined;
  [RootScreens.SEARCHINPUT]: undefined;
  [RootScreens.AUTHEN]: undefined;
  [RootScreens.LOGIN]: undefined;
  [RootScreens.REGISTER]: undefined;
  [RootScreens.IOTDASHBOARD]: undefined;
  [RootScreens.FAVOURITE]: undefined;
  [RootScreens.DETAILv2]: { recipeId: number };
  [RootScreens.INSERT_INGREDIENTS]:  undefined;
  [RootScreens.SURVEY]:  undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

const ApplicationNavigator = () => {
  const { userData } = useSelector((state: any) => state.auth);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [isCheckingLogin, setIsCheckingLogin] = useState(true); // Track login check status
  const dispatch = useDispatch();
  const [getUserData, { isLoading, data, error }] = useLazyGetUserQuery();

  useEffect(() => {
    const checkLoginStatus = async () => {
      if (userData) {
        setIsLoggedIn(true);
      } else {
        const storedUserData = await AsyncStorage.getItem("userData");

        if (storedUserData) {
          const parsedUserData = JSON.parse(storedUserData);
          setIsLoggedIn(true);

          const response = await getUserData({id: parsedUserData.userId, token: parsedUserData.token});

          if (response && response.data) {
            dispatch(setUserData({ ...parsedUserData.token, user: response.data }));
          }
        }
      }
      setIsCheckingLogin(false);
    };

    checkLoginStatus();
  }, [userData, dispatch, getUserData]);

  if (isCheckingLogin) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar/>
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          {isLoggedIn ? (
            <>
              <RootStack.Screen
                name={RootScreens.MAIN}
                component={MainNavigator}
              />
              <RootStack.Screen
                  name={RootScreens.LOGIN}
                  component={LoginContainer}
                  options={{}}
              />
              <RootStack.Screen
                  name={RootScreens.REGISTER}
                  component={RegisterContainer}
                  options={{}}
              />
            </>
          ) : (
            <>
            <RootStack.Screen
              name={RootScreens.ONBOARDING_0}
              component={Onboarding_0}
            />
            <RootStack.Screen
              name={RootScreens.ONBOARDING_LIST}
              component={Onboarding_list}
            />
            <RootStack.Screen
                name={RootScreens.AUTHEN}
                component={AuthenContainer}
                options={{}}
            />
            <RootStack.Screen
                name={RootScreens.LOGIN}
                component={LoginContainer}
                options={{}}
            />
            <RootStack.Screen
                name={RootScreens.REGISTER}
                component={RegisterContainer}
                options={{}}
            />
            <RootStack.Screen
              name={RootScreens.MAIN}
              component={MainNavigator}
              options={{}}
            />
            </>
          )}
            <RootStack.Screen
              name={RootScreens.OCAMERA}
              component={OCameraContainer}
            />
            <RootStack.Screen
              name={RootScreens.DETAIL}
              component={HomeDetailContainer}
              options={{}}
            />
            <RootStack.Screen
              name={RootScreens.DETAILALL}
              component={RecipeDetailAllContainer}
              options={{}}
            />
            <RootStack.Screen
              name={RootScreens.PROFILE}
              component={ProfileDetailContainer}
              options={{}}
            />
            <RootStack.Screen
                name={RootScreens.SEARCHRESULT}
                component={SearchResultContainer}
                options={{}}
            />
            <RootStack.Screen
                name={RootScreens.SEARCHINPUT}
                component={SearchInputContainer}
                options={{}}
            />
            <RootStack.Screen
                name={RootScreens.IOTDASHBOARD}
                component={IoTDashboardContainer}
                options={{}}
            />
            <RootStack.Screen
                name={RootScreens.FAVOURITE}
                component={FavouriteContainer}
                options={{}}
            />
            <RootStack.Screen 
                name={RootScreens.DETAILv2}
                component={RecipeDetailScreenContainer}
                options={{}}
            />
            <RootStack.Screen 
                name={RootScreens.INSERT_INGREDIENTS}
                component={InsertIngredientsContainer}
                options={{}}
            />
            <RootStack.Screen 
                name={RootScreens.SURVEY}
                component={SurveyContainer}
                options={{}}
            />
        </RootStack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export { ApplicationNavigator };