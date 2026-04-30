"use client";
import styles from './page.module.css'
import HomePage from "./home/home"
import {useRecipes} from "../hooks/useRecipes"
import {useFavorites} from "../hooks/useFavorites"
export default function Home() { 
  const { favorites, toggleFavorite } = useFavorites()
  const { recipes, loading, loadError, loadRecipes, addRecipe } = useRecipes()

    if (loading) {
    return (
      <div className={styles.statusScreen}>
        <p className={styles.statusText}>Loading recipes…</p>
      </div>
    )
  }

  if (loadError) {
    return (
      <div className={styles.statusScreen}>
        <p className={styles.statusText}>{loadError}</p>
        <button type="button" className={styles.retry} onClick={loadRecipes}>
          Retry
        </button>
      </div>
    )
  }
  return (
    <HomePage
          recipes={recipes}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
    />
  );
}
