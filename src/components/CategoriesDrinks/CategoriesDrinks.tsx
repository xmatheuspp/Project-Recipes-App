import { useContext, useEffect, useState } from 'react';
import ContextApp from '../../Context/ContextApp';
import style from './CategoriesDrinks.module.css';
import all from '../../images/All.svg';
import cocktailImg from '../../images/cocktail.svg';
import drinksImg from '../../images/drink.svg';
import shakeImg from '../../images/shake.svg';
import otherImg from '../../images/other.svg';
import cocoaImg from '../../images/cocoa.svg';

function CategoriesDrinks() {
  const [categoriesApiDrinks, setCategoriesApiDrinks] = useState <[]>([]);
  const [loading, setLoading] = useState(false);
  const { setDrinksData } = useContext(ContextApp);
  const [toggle, setToggle] = useState(false);

  async function filterApiDrink() {
    const response = await fetch('https://www.thecocktaildb.com/api/json/v1/1/list.php?c=list');
    const data = await response.json();
    setCategoriesApiDrinks(data.drinks);
    setLoading(false);
  }

  useEffect(() => {
    filterApiDrink();
  }, []);

  async function handleClickDrink(strCategory: string) {
    if (toggle === false) {
      const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=${strCategory}`);
      const data = await response.json();
      console.log(data);

      setDrinksData(data.drinks);
      setToggle(!toggle);
    }
    if (toggle) {
      removeFilterDrinks();
      setToggle(!toggle);
    }
  }
  async function removeFilterDrinks() {
    const response = await fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=');
    const data = await response.json();
    setDrinksData(data.drinks);
  }
  return (
    <div>

      {loading ? (<p> carregando...</p>)
        : categoriesApiDrinks.map(({ strCategory }, index) => index < 5 && (
          <div
            className={ style.iconsContainer }
            key={ index }
          >
            <button
              className={ style.iconsDrinks }
              onClick={ () => handleClickDrink(strCategory) }
              data-testid={ `${strCategory}-category-filter` }
              type="button"
            >
              {strCategory === 'Ordinary Drink'
              && <img className={ style.imgFormat } src={ drinksImg } alt="img1" /> }
              {strCategory === 'Cocktail' && <img src={ cocktailImg } alt="img1" />}
              {strCategory === 'Shake' && <img src={ shakeImg } alt="img1" />}
              {strCategory === 'Other / Unknown' && <img
                className={ style.imgFormat }
                src={ otherImg }
                alt="img1"
              />}
              {strCategory === 'Cocoa' && <img src={ cocoaImg } alt="img1" />}

            </button>
          </div>
        ))}

      <button
        className={ style.iconsContainerAll }
        onClick={ removeFilterDrinks }
        type="button"
        data-testid="All-category-filter"
      >
        <img src={ all } alt="button All" />

      </button>

    </div>
  );
}
export default CategoriesDrinks;
