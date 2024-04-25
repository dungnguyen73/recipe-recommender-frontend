import { SearchInput } from "./SearchInput";
import React, { useState, useEffect } from "react";
import { useLazySearchByCategoryQuery } from "@/Services";
import { useNavigation, useRoute } from "@react-navigation/native";
import { roundNumber } from "i18n-js/typings/helpers";
import { useTypedSelector } from "@/Store";

export const SearchInputContainer = () => {
    const searchkey = useTypedSelector(state =>{
        return state.home.searchKey
    })
    const [fetchOne, { data, isSuccess, isLoading, isFetching, error }] =
    useLazySearchByCategoryQuery();

  useEffect(() => {
    fetchOne(searchkey);
  }, [fetchOne,searchkey]);

    return <SearchInput data={data}  isLoading={isLoading}/>;
};