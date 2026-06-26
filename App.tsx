import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { RecipeProvider } from './src/context/RecipeContext';

function App() {
  return (
    <RecipeProvider>
      <AppNavigator />
    </RecipeProvider>
  );
}

export default App;
