import Link from 'next/link'
import FavoriteButton from '../../../components/ui/FavoriteButton/FavoriteButton'
import styles from './RecipeCard.module.css'

export default function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  return (
    <article className={styles.card}>
      <Link className={styles.link} href={`/recipe/${recipe.id}`}>
        <img
          className={styles.image}
          src={recipe.image}
          alt=""
        />
        <div className={styles.body}>
          <h2 className={styles.name}>{recipe.name}</h2>
          <span className={styles.badge}>{recipe.category}</span>
          <p className={styles.duration}>{recipe.duration} min</p>
        </div>
      </Link>
      <div className={styles.footer}>
        <FavoriteButton
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
        />
      </div>
    </article>
  )
}