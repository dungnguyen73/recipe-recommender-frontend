// // import { HomeDetails } from "./HomeDetails";
// // import React, { useState, useEffect } from "react";
// // import { useLazyGetRecipeQuery } from "@/Services";
// // import { useNavigation, useRoute } from "@react-navigation/native";
// // import { roundNumber } from "i18n-js/typings/helpers";


// // export const HomeDetailContainer = () => {
// //   const [userId, setUserId] = useState("541219");

// //   const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
// //   useLazyGetRecipeQuery();
  
  
// //   // setUserId(route.params);

// //   useEffect(() => {
// //     fetchOne(userId);
// //   }, [fetchOne, userId]);
// //   //const route = useRoute();

// //   return <HomeDetails data={data} isLoading={isLoading}/>;
// // };
// import { HomeDetails } from "./HomeDetails";
// import React, { useState, useEffect } from "react";
// import { useLazyGetRecipeQuery } from "@/Services";
// import { useNavigation, useRoute } from "@react-navigation/native";

// export const HomeDetailContainer = () => {
//   const [userId, setUserId] = useState("541182");

//   const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
//   useLazyGetRecipeQuery();

//   useEffect(() => {
//     fetchOne(userId);
//     console.log(fetchOne(userId));
//   }, [fetchOne, userId]);
//   const route = useRoute();
//   console.log("Data:", data);
//   return <HomeDetails data={data} isLoading={isLoading} route={route} />;
// };
import { RecipeDetailAll } from "./RecipeDetailAll";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeIdQuery } from "@/Services";
import { useNavigation, useRoute } from "@react-navigation/native";
import { roundNumber } from "i18n-js/typings/helpers";
import { useTypedSelector } from "@/Store";

export const RecipeDetailAllContainer = () => {
  //const [userId, setUserId] = useState("541219");
  const userId = useTypedSelector(state => {
    // console.log(11111,state.home);
    
    return state.home.userId})
  const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] = useLazyGetRecipeIdQuery();
  
  useEffect(() => {
    fetchOne(userId);
  }, [fetchOne,userId]);
  const navigation = useNavigation();
  const route = useRoute();

  return <RecipeDetailAll data={data} isLoading={isLoading} route={route}/>;
};