import React from "react";
import { StatusBar } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { HomeContainer } from "@/Screens/Home";
import { Onboarding_0 } from "@/Screens/Onboarding_0"
import { Onboarding_1, Onboarding_2, Onboarding_list } from "@/Screens/Onboarding_1";
import { Welcome } from "@/Screens/Welcome";
import { RootScreens } from "@/Screens";
import { MainNavigator } from "./Main";
import { OCameraContainer } from "@/Screens/OpenCamera";
import { HomeDetails } from "@/Screens/HomeDetails/HomeDetails";
import { HomeDetailContainer } from "@/Screens/HomeDetails";
import { RecipeDetailAllContainer } from "@/Screens/RecipeDetailAll";
import { ProfileDetail } from "@/Screens/ProfileDetail/ProfileDetail";
import { ProfileDetailContainer } from "@/Screens/ProfileDetail";
import { SearchResultContainer } from "@/Screens/SearchResultsDisplay";
import { SearchInputContainer } from "@/Screens/SearchInput";
import { AuthenContainer } from "@/Screens/Authen";
// import { Onboarding_2 } from "@/Screens/Onboarding_1/Onboarding_2";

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
};
// Create a native stack navigator
const RootStack = createNativeStackNavigator<RootStackParamList>();

// @refresh reset
const ApplicationNavigator = () => {
  return (
    // Component manage navigation tree
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar/>
        {/* Navigator is the component to contain the Sreens to render */}
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          {/* <RootStack.Screen
            name={RootScreens.WELCOME}
            component={Welcome}
          /> */}
          <RootStack.Screen
            name={RootScreens.ONBOARDING_0}
            component={Onboarding_0}
          />
          <RootStack.Screen
            name={RootScreens.ONBOARDING_LIST}
            component={Onboarding_list}
          />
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
              name={RootScreens.AUTHEN}
              component={AuthenContainer}
              options={{}}
          />


          <RootStack.Screen
            name={RootScreens.MAIN}
            component={MainNavigator}
            options={{}}
          />
         
        </RootStack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export { ApplicationNavigator };
