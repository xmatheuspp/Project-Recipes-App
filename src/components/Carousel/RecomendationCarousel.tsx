import { useContext, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ContextApp from '../../Context/ContextApp';
import '../RecipeDetails..css';
import style from './RecomendationCarousel.module.css';

function RecomendationCarousel() {
  const { recomendation } = useContext(ContextApp);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className={ style.carousel }>
      { pathname.includes('/meals')
        ? recomendation?.slice(0, 6).map(({ strDrink,
          strDrinkThumb, idDrink }:any, index) => (
            <div
              className={ style.carouselDivImage }
              data-testid={ `${index}-recommendation-card` }
              key={ index }
            >
              <h1
                data-testid={ `${index}-recommendation-title` }
              >
                { strDrink }
              </h1>
              <img
                className={ style.imageCarousel }
                src={ strDrinkThumb }
                alt={ strDrink }
              />
            </div>
        ))

        : recomendation?.slice(0, 6).map(({ strMeal, strMealThumb }:any, index) => (
          <div
            className={ style.carouselDivImage }
            data-testid={ `${index}-recommendation-card` }
            key={ index }
          >
            <img
              className={ style.imageCarousel }
              src={ strMealThumb }
              alt={ strMeal }
            />
            <h1 data-testid={ `${index}-recommendation-title` }>
              { strMeal }
            </h1>
          </div>
        ))}
    </div>
  );
}
export default RecomendationCarousel;
