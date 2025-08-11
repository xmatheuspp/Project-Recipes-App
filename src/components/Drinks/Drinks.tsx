import { useContext, useEffect } from 'react';
import ContextApp from '../../Context/ContextApp';
import Footer from '../Footer';
import Recipes from '../Recipes/Recipes';
import style from './Drinks.module.css';

function Drinks() {
  const { setDrinksData } = useContext(ContextApp);
  const { setFavData } = useContext(ContextApp);
  useEffect(() => {
    const getFavoritesRecipes = JSON.parse(localStorage.getItem('favoriteRecipes'));
    setFavData(getFavoritesRecipes);
    const api = async () => {
      const response = await fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=');
      const data = await response.json();
      setDrinksData(data.drinks);
    };
    api();
  }, []);
  return (
    <div>
      <Recipes />
      <Footer />
    </div>
  );
}
export default Drinks;
