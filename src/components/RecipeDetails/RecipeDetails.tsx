import { useContext, useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { DrinksFetch } from '../../apiSearch.ts/FetchDrinksAPI';
import { MealsFetch } from '../../apiSearch.ts/FetchMealsAPI';
import ContextApp from '../../Context/ContextApp';
import RecomendationCarousel from '../Carousel/RecomendationCarousel';
import ButtonStartRecipe from '../ButtonStartRecipe';
import ButtonCompartilhar from '../ButtonCompartilhar';
import ButtonFavoritar from '../ButtonFavoritar';
import style from './RecipeDetails.module.css';

function RecipeDetails() {
  const { setRecomendation } = useContext(ContextApp);
  const { idDaReceita } = useParams();
  const { pathname } = useLocation();
  type CurrentRecipeType = {
    img: string,
    title: string,
    category: string,
    ingredients: string[],
    instructions: string,
    video?: string | null,
    alcoholic?: string | null,
  };

  const [currentRecipe, setCurrentRecipe] = useState<CurrentRecipeType>({
    img: '',
    title: '',
    category: '',
    ingredients: [],
    instructions: '',
  });

  const arrayNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
    '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'];

  useEffect(() => {
    const reqApiRecipe = async () => {
      setRecomendation(await MealsFetch());
      if (pathname.includes('drink')) {
        const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${idDaReceita}`);
        const data = await response.json();
        console.log(data.drinks[0]);
        const ingredientsArray: string[] = [];
        arrayNumbers.forEach((ele) => {
          if (data.drinks[0][`strIngredient${ele}`] !== null
              && data.drinks[0][`strIngredient${ele}`] !== undefined) {
            const ing = `${data.drinks[0][`strMeasure${ele}`]}
              ${data.drinks[0][`strIngredient${ele}`]}`;
            ingredientsArray.push(ing);
          }
        });

        setCurrentRecipe({
          img: data.drinks[0].strDrinkThumb,
          title: data.drinks[0].strDrink,
          category: '',
          ingredients: ingredientsArray,
          instructions: data.drinks[0].strInstructions,
          alcoholic: data.drinks[0].strAlcoholic,
        });
      }
      if (pathname.includes('meals')) {
        setRecomendation(await DrinksFetch());
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idDaReceita}`);
        const data = await response.json();
        const ingredientsArray: string[] = [];
        arrayNumbers.forEach((ele) => {
          if (data.meals[0][`strIngredient${ele}`] !== ''
              && data.meals[0][`strIngredient${ele}`] !== undefined) {
            const ing = `${data.meals[0][`strMeasure${ele}`]}
              ${data.meals[0][`strIngredient${ele}`]}`;
            ingredientsArray.push(ing);
          }
        });
        setCurrentRecipe({
          img: data.meals[0].strMealThumb,
          title: data.meals[0].strMeal,
          category: data.meals[0].strCategory,
          ingredients: ingredientsArray,
          instructions: data.meals[0].strInstructions,
          video: data.meals[0].strYoutube,
        });
      }
    };
    reqApiRecipe();
  }, []);

  const {
    img, title, ingredients, category, instructions, video, alcoholic } = currentRecipe;

  return (
    <div>
      <div className={ style.divFormat }>

        <div className={ style.divIngredientsGeral }>

          { currentRecipe && (
            <div className={ style.backgroundDetails }>
              <img
                className={ style.imgDetails }
                data-testid="recipe-photo"
                src={ img }
                alt={ title }
              />
              <div>
                <h3
                  className={ style.titleDetails }
                  data-testid="recipe-title"
                >
                  {title}

                </h3>
              </div>
              <div className={ `${style.instructionsDiv} ${style.instructionsDiv2}` }>
                <h3
                  className={ style.instructions }
                  data-testid="instructions"
                >
                  {/* {instructions.length > 100 ? `${instructions.substring(0, 100)}...`
                    : instructions} */}
                  {instructions}

                </h3>
              </div>
              <div className={ style.alcoolDiv }>
                {alcoholic
                 && (
                   <h3
                     className={ style.Alcool }
                     data-testid="recipe-category"
                   >
                     {alcoholic}

                   </h3>)}
              </div>
              <div>
                <h3
                  className={ style.category }
                  data-testid="recipe-category"
                >
                  {category}

                </h3>
              </div>
              {
          //     video
          // && <iframe
          //   data-testid="video"
          //   src={ video }
          //   title="YouTube video player"
          //   width="500"
          //   height="300"
          //   frameBorder="0"
          // />
        }

            </div>
          )}
          <div className={ style.divIngredientAll }>
            {ingredients?.map((ingredient, index) => (
              <div
                className={ style.ingredientDiv }
                key={ index }
                data-testid={ `${index}-ingredient-name-and-measure` }
              >
                {ingredient}
              </div>
            ))}
          </div>
        </div>
        <div className={ style.divCarroselButton }>
          <RecomendationCarousel />
          <ButtonStartRecipe />
          <ButtonCompartilhar />
          <ButtonFavoritar pathName={ pathname } idDaReceita={ idDaReceita } />
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;
