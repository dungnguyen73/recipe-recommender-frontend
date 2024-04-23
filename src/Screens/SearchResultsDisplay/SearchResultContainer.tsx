import { SearchResult } from "./SearchResult";
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeIdQuery } from "@/Services";
import { useNavigation, useRoute } from "@react-navigation/native";
import { roundNumber } from "i18n-js/typings/helpers";
import { useTypedSelector } from "@/Store";

export const SearchResultContainer = () => {


    return <SearchResult />;
};