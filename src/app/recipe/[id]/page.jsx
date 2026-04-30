"use client";
import RecipeDetail from "./components/RecipeDetail/RecipeDetail";
import {useFavorites} from "../../../hooks/useFavorites"
import { useRecipes } from "../../../hooks/useRecipes";
export default function RecipeDetailPageHome(){
    const { favorites, toggleFavorite } = useFavorites()
  const { recipes, loading, loadError, loadRecipes, addRecipe } = useRecipes()
    return(
        <RecipeDetail
        recipes={recipes}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
        />
    )
}