import { useContext, useEffect, useState } from 'react';
import ContextApp from '../../Context/ContextApp';
import imgBeff from '../../images/beef.svg';
import chicken from '../../images/chicken.svg';
import Goat from '../../images/goat.svg';
import Desert from '../../images/dessert.svg';
import Breakfast from '../../images/breakfast (1).svg';
import all from '../../images/All.svg';
import styles from './CategoriesMeals.module.css';

function CategoriesMeals() {
  const [categoriesApi, setCategoriesApi] = useState <[]>([]);
  const [loading, setLoading] = useState(false);
  const { setMealsData } = useContext(ContextApp);
  const [toggle, setToggle] = useState(false);

  async function filterApiMeals() {
    const response = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list');
    const data = await response.json();
    setCategoriesApi(data.meals);
    setLoading(false);
  }
  useEffect(() => {
    filterApiMeals();
  }, []);

  async function handleClickMeals(strCategory: string) {
    if (toggle === false) {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${strCategory}`);
      const data = await response.json();

      setMealsData(data.meals);
      setToggle(!toggle);
    }
    if (toggle) {
      removeFilterMeals();
      setToggle(!toggle);
    }
  }
  async function removeFilterMeals() {
    const response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
    const data = await response.json();
    setMealsData(data.meals);
  }

  return (
    <div className={ styles.icons }>
      {loading ? (<p> carregando...</p>)
        : categoriesApi.map(({ strCategory }, index) => index < 5 && (
          <div className={ styles.iconsContainer } key={ index }>
            <button
              className={ styles.iconsMeals }
              onClick={ () => handleClickMeals(strCategory) }
              data-testid={ `${strCategory}-category-filter` }
              type="button"
            >
              {strCategory === 'Beef' && <img src={ imgBeff } alt="img1" /> }
              {strCategory === 'Chicken' && <img src={ chicken } alt="img1" />}
              {strCategory === 'Goat' && <img src={ Goat } alt="img1" />}
              {strCategory === 'Dessert' && <img src={ Desert } alt="img1" />}
              {strCategory === 'Breakfast' && <img src={ Breakfast } alt="img1" />}
            </button>
          </div>
        ))}

      <button
        className={ styles.iconsContainerAll }
        onClick={ removeFilterMeals }
        data-testid="All-category-filter"
        type="button"
      >
        <img src={ all } alt="imagem all" />

      </button>
    </div>
  );
}
export default CategoriesMeals;
