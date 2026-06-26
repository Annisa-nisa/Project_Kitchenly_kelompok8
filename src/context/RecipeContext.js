import React, { createContext, useState } from 'react';
import initialRecipes from '../data/initialRecipes';

export const RecipeContext = createContext({
  recipes: [],
  addRecipe: () => {},
  updateRecipe: () => {},
});

export function RecipeProvider({ children }) {
  const [recipes, setRecipes] = useState(initialRecipes);

  const addRecipe = recipe => {
    setRecipes(prevRecipes => [recipe, ...prevRecipes]);
  };

  const updateRecipe = updatedRecipe => {
    setRecipes(prevRecipes =>
      prevRecipes.map(recipe =>
        recipe.id === updatedRecipe.id ? updatedRecipe : recipe
      )
    );
  };

  return (
    <RecipeContext.Provider value={{ recipes, addRecipe, updateRecipe }}>
      {children}
    </RecipeContext.Provider>
  );
}
