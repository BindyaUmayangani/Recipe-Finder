export default function RecipeDetails({ recipe, onBack, toggleFavorite, favorites }) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ing) ingredients.push(`${ing} - ${measure}`);
  }

  const isFav = favorites.some((fav) => fav.idMeal === recipe.idMeal);

  return (
    <div className="recipe-details">
      {/* Back button */}
      <button className="back-btn" onClick={onBack}>⬅ Back</button>

      {/* Recipe title */}
      <h2>{recipe.strMeal}</h2>

      {/* Centered image */}
      <div className="image-container">
        <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      </div>

      {/* Floating Favorite Button */}
      <button className="fav-btn-circle" onClick={() => toggleFavorite(recipe)}>
        {isFav ? "💔" : "❤️"}
      </button>

      {/* Ingredients */}
      <h3>Ingredients</h3>
      <ul>
        {ingredients.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>

      {/* Instructions */}
      <h3>Instructions</h3>
      <p>{recipe.strInstructions}</p>

      {/* YouTube Link */}
      {recipe.strYoutube && (
        <a className="yt-link" href={recipe.strYoutube} target="_blank" rel="noreferrer">
          ▶ Watch Tutorial
        </a>
      )}
    </div>
  );
}
