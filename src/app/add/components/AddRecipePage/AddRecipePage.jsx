"use client";
import { useRouter } from 'next/navigation'
import AddRecipeForm from '../AddRecipeForm/AddRecipeForm'
import styles from './AddRecipePage.module.css'

export default function AddRecipePage({ onAddRecipe }) {
  const router = useRouter()

  async function handleAddRecipe(recipe) {
    await onAddRecipe(recipe)
    router.push('/')
  }

  return (
    <div className={styles.page}>
      <header className={styles.toolbar}>
        <button
          type="button"
          className={styles.back}
          onClick={() => router.back()}
        >
          Back
        </button>
      </header>
      <main className={styles.main}>
        <h1 className={styles.title}>Add a recipe</h1>
        <AddRecipeForm onAddRecipe={handleAddRecipe} />
      </main>
    </div>
  )
}