import { useState } from "react";
import RecipeCard from "./RecipeCard";
import RecipeDetails from "./RecipeDetails";

export default function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const searchRecipes = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`
    );
    const data = await res.json();
    setRecipes(data.meals || []);
    setLoading(false);
  };

  const viewRecipe = async (id) => {
    setLoading(true);
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    const data = await res.json();
    setSelectedRecipe(data.meals[0]);
    setLoading(false);
  };

  const toggleFavorite = (recipe) => {
    const exists = favorites.find((fav) => fav.idMeal === recipe.idMeal);
    let updated;
    if (exists) {
      updated = favorites.filter((fav) => fav.idMeal !== recipe.idMeal);
    } else {
      updated = [...favorites, recipe];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="app">
      <h1>🍲 Recipe Finder</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter ingredient (e.g. chicken)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchRecipes()}
        />
        <button onClick={searchRecipes}>🔍 Search</button>
      </div>

      {loading && <p className="loading">⏳ Loading recipes...</p>}

      {!loading && !selectedRecipe && recipes.length === 0 && (
        <p className="empty-msg">👉 Try searching for an ingredient above!</p>
      )}

      {selectedRecipe ? (
        <RecipeDetails
          recipe={selectedRecipe}
          onBack={() => setSelectedRecipe(null)}
          toggleFavorite={toggleFavorite}
          favorites={favorites}
        />
      ) : (
        <div>
          {favorites.length > 0 && (
            <div>
              <h2>❤️ Favorites</h2>
              <div className="recipe-list">
                {favorites.map((r) => (
                  <RecipeCard
                    key={r.idMeal}
                    recipe={r}
                    onClick={() => viewRecipe(r.idMeal)}
                  />
                ))}
              </div>
            </div>
          )}

          <h2>🔎 Search Results</h2>
          <div className="recipe-list">
            {recipes.map((r) => (
              <RecipeCard
                key={r.idMeal}
                recipe={r}
                onClick={() => viewRecipe(r.idMeal)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
