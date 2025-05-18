
import React, { useState, useEffect } from "react";
import { useLazyGetRecipeQuery, useLazySearchByCategoryQuery } from "@/Services";
import { useTypedSelector } from "@/Store";
import { getRecipeRequest, Recipe } from "@/Types";
import { ActivityIndicator, Text } from "react-native";

import { SearchResult } from "./SearchResult";
import { useSelector } from "react-redux";

export const SearchResultContainer = () => {
  const { userData, ...rest } = useSelector((state: any) => state.auth);
  const searchkey = useTypedSelector(state => state.home.searchKey);
  
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const [fetchOne, { isLoading, isFetching, error }] = useLazyGetRecipeQuery({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchPayload : getRecipeRequest = {
          search_text: searchkey,
          page,
          limit,
        }
        if(!searchkey) {
          fetchPayload.recipe_preferences = userData?.user?.recipe_preference?.join(",");
        }

        const response = await fetchOne(fetchPayload).unwrap();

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
  return <SearchResult data={recipes}  isLoading={isLoading} isLoadingMore={isLoadingMore} loadMore={loadMore} />
};
