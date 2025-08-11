import { useContext, useEffect } from 'react';
import ContextApp from '../../Context/ContextApp';
import Footer from '../Footer';
import Recipes from '../Recipes/Recipes';
import styles from './Meals.module.css';

function Meals() {
  const { setFavData } = useContext(ContextApp);
  const { setMealsData } = useContext(ContextApp);
  useEffect(() => {
    const getFavoritesRecipes = JSON.parse(localStorage.getItem('favoriteRecipes'));
    setFavData(getFavoritesRecipes);
    const api = async () => {
      const response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
      const data = await response.json();
      setMealsData(data.meals);
    };
    api();
  }, []);

  return (
    <div className={ styles.test }>
      <Recipes />
      <Footer />
    </div>
  );
}

export default Meals;
