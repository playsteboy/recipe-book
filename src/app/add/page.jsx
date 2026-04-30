"use client";
import AddRecipePage from "./components/AddRecipePage/AddRecipePage"
import {useRecipes} from "../../hooks/useRecipes"
export default function AddRecipePageHome(){
    const { recipes, loading, loadError, loadRecipes, addRecipe } = useRecipes()
    return(
        <AddRecipePage onAddRecipe={addRecipe}/>
    )
}