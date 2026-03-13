import { SearchInput } from "./SearchInput";
import React, { useState, useEffect } from "react";
import { useLazySearchByCategoryQuery } from "@/Services";
import { useNavigation, useRoute } from "@react-navigation/native";
import { roundNumber } from "i18n-js/typings/helpers";
import { useTypedSelector } from "@/Store";
import { Recipe } from "@/Types";
import { ActivityIndicator, Text } from "react-native";

export const SearchInputContainer = () => {
    const searchkey = useTypedSelector(state => state.home.searchKey);
      
      const [page, setPage] = useState(1);
      const [limit] = useState(10);
      const [recipes, setRecipes] = useState<Recipe[]>([]);
      const [hasMore, setHasMore] = useState(true);
      const [isLoadingMore, setIsLoadingMore] = useState(false);
    
      const [fetchOne, { isLoading, isFetching, error }] = useLazySearchByCategoryQuery();
    
      useEffect(() => {
        const fetchData = async () => {
          try {
            const response = await fetchOne({
              search_text: searchkey,
              page: page,
              limit,
            }).unwrap();
    
            if (Array.isArray(response)) {
              setRecipes(prev => (page === 1 ? response : [...prev, ...response]));
              setHasMore(response.length === limit);
            } else {
              setHasMore(false);
            }
          } catch (error) {
            console.error("Fetch Error:", error);
          } finally {
            setIsLoadingMore(false);
          }
        };
        // fetch only page change
        fetchData();
      }, [page]); 
    
      useEffect(() => {
        setPage(1);
        setRecipes([]);
        setHasMore(true);
      }, [searchkey]); 
    
      const loadMore = () => {
        if (!isFetching && hasMore) {
          setIsLoadingMore(true);
          setPage(prev => prev + 1);
        }
      };
    
      if (isLoading && page === 1) {
        return <ActivityIndicator size="large" color="#0000ff" />;
      }
    
      if (error) {
        return <Text>Error loading the results. Please try again later.</Text>;
      }
    return <SearchInput data={recipes}  isLoading={isLoading} />;
};