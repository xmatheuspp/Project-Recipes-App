import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ContextApp from '../../Context/ContextApp';
import CategoriesDrinks from '../CategoriesDrinks/CategoriesDrinks';
import CategoriesMeals from '../CategoriesMeals';
import style from './Recipes.module.css';

function Recipes() {
  const { meals, drinks } = useContext(ContextApp);
  const { pathname } = useLocation();

  return (
    <div className={ pathname === '/meals' ? style.bodyLayout : style.bodyDrinks }>
      { pathname === '/meals'
        ? meals && meals.map((meal, index) => index < 12 && (
          <div
            className={ style.alignDiv }
            key={ meal.idMeal }
            data-testid={ `${index}-recipe-card` }
          >
            <Link to={ `/meals/${meal.idMeal}` }>
              <img
                className={ style.imageRecipe }
                data-testid={ `${index}-card-img` }
                src={ meal.strMealThumb }
                alt={ meal.strMeal }
              />
            </Link>
            <p
              className={ style.imageRecipeName }
              data-testid={ `${index}-card-name` }
            >
              {meal.strMeal.length > 12 ? `${meal.strMeal.substring(0, 12)}...`
                : meal.strMeal}

            </p>
          </div>
        ))
        : drinks && drinks.map((drink, index) => index < 12 && (
          <div
            className={ style.alignDiv }
            key={ drink.idDrink }
            data-testid={ `${index}-recipe-card` }
          >

            <Link to={ `/drinks/${drink.idDrink}` }>
              <img
                className={ style.imageRecipe }
                data-testid={ `${index}-card-img` }
                src={ drink.strDrinkThumb }
                alt={ drink.strDrink }
              />
            </Link>
            <p
              className={ style.imageRecipeName }
              data-testid={ `${index}-card-name` }
            >
              {drink.strDrink.length > 12 ? `${drink.strDrink.substring(0, 12)}...`
                : drink.strDrink}

            </p>
          </div>
        ))}
      { pathname === '/meals'
        ? <CategoriesMeals />
        : <CategoriesDrinks />}

    </div>
  );
}
export default Recipes;
