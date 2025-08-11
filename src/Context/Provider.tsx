import { useState } from 'react';
import ContextApp from './ContextApp';
import { MealsType, DrinkType, FavoriteRecipesTypes } from '../types';

type ChildrenType = {
  children: React.ReactNode,
};

function ProviderApp({ children }: ChildrenType) {
  const [mealsData, setMealsData] = useState<MealsType[]>([]);
  const [favData, setFavData] = useState<FavoriteRecipesTypes[]>([]);
  const [drinksData, setDrinksData] = useState<DrinkType[]>([]);
  const [recomendation, setRecomendation] = useState<MealsType[] | DrinkType[]>([]);

  const values = {
    meals: mealsData,
    drinks: drinksData,
    setMealsData,
    setDrinksData,
    setRecomendation,
    recomendation,
    favData,
    setFavData,
  };
  return (
    <ContextApp.Provider value={ values }>
      {children}
    </ContextApp.Provider>
  );
}

export default ProviderApp;
