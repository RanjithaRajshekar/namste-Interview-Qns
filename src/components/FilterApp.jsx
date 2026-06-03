import { useState } from "react";
import recipesData from "./recipesData";

const RecipeFilterApp = () => {
  const [cart, setCart] = useState([]);
  const [minRating, setMinRating] = useState(4);

  const filteredRecipes = recipesData.filter(
    (recipe) => recipe.rating >= minRating,
  );

  function cartHandler(recipe) {
    setCart((prevCart) => [...prevCart, recipe]);
  }

  const averageRating =
    filteredRecipes.reduce((sum, recipe) => sum + recipe.rating, 0) /
    (filteredRecipes.length || 1);

  const totalCartItem = cart.length;
  return (
    <div>
      <div>
        <label htmlFor="ratingFilter">Filter by Rating : </label>
        <select
          value={minRating}
          onChange={(e) => setMinRating(parseFloat(e.target.value))}
        >
          <option value={4.0}>4.0+</option>
          <option value={4.3}>4.3+</option>
          <option value={4.5}>4.5+</option>
          <option value={4.7}>4.7+</option>
          <option value={4.9}>4.9</option>
        </select>
      </div>
      <div>
        <h4>Cart Items:{totalCartItem}</h4>
      </div>
      <div>
        <h3>
          Average Ratings : {averageRating.toFixed(2)} ({filteredRecipes.length}{" "}
          recipes)
        </h3>
      </div>
      <h1>🍽️ Recipe Explorer</h1>
      {filteredRecipes.map((recipe) => (
        <div className="recipe-card" key={recipe.id}>
          <div>
            <img src={recipe.image} width="140px" />
            <h4>{recipe.name}</h4>
            <h5>🍽️ {recipe.cuisine}</h5>
            <h5>
              Rating : {recipe.rating}({recipe.reviewCount}) reviews
            </h5>
            <button onClick={cartHandler}>Add to Cart</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecipeFilterApp;
