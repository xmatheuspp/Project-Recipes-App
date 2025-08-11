import { useEffect, useState } from 'react';
import clipboardCopy from 'clipboard-copy';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { SearchMealsById } from '../apiSearch.ts/FetchMealsAPI';
import { SearchDrinksById } from '../apiSearch.ts/FetchDrinksAPI';
import ButtonFavoritar from './ButtonFavoritar';
import { CurrentRecipeType, DoneRecipesTypes } from '../types';
import compartilhar from '../images/shareIcon.svg';
import './RecipeInProgress.css';
import { setDrinks, setMeals } from '../helpers';

function RecipeInProgress() {
  const navigate = useNavigate();
  const [linkCopy, setLinkCopy] = useState(false);
  const copy = clipboardCopy;
  const [recipeInProgress, setProgress] = useState<CurrentRecipeType>({
    title: '',
    img: '',
    category: '',
    ingredients: [],
    instructions: '',
  });
  const [doneRecipe, setDoneRecipe] = useState<DoneRecipesTypes | any>({});
  const [arrayIngredients, setArrayIngredients] = useState<any>([]);
  const { idDaReceita } = useParams();
  const { pathname } = useLocation();
  console.log(pathname);

  const arrayNumbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10',
    '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'];

  useEffect(() => {
    async function reqApi() {
      if (pathname.includes('meals')) {
        const data = await SearchMealsById(idDaReceita);
        const ingredientsArray: string[] = [];
        arrayNumbers.forEach((ele) => {
          if (data[`strIngredient${ele}`] !== ''
            && data[`strIngredient${ele}`] !== undefined
            && data[`strIngredient${ele}`] !== null) {
            ingredientsArray.push(data[`strIngredient${ele}`]);
          }
        });
        const { strMeal, strMealThumb, strCategory,
          strInstructions, idMeal, strTags, strArea,

        } = data;
        setProgress({
          title: strMeal,
          img: strMealThumb,
          category: strCategory,
          instructions: strInstructions,
          ingredients: ingredientsArray,

        });
        setDoneRecipe({
          id: idMeal,
          type: 'meal',
          nationality: strArea,
          category: strCategory,
          name: strMeal,
          image: strMealThumb,
          doneDate: new Date().toISOString(),
          tags: strTags ? strTags.split(',') : [],
          alcoholicOrNot: '',

        });
      }
    }reqApi();
  }, []);
  useEffect(() => {
    async function reqApiDrinks() {
      if (pathname.includes('drinks')) {
        const data = await SearchDrinksById(idDaReceita);
        const ingredientsArray: string[] = [];
        arrayNumbers.forEach((ele) => {
          if (data[`strIngredient${ele}`] !== null
        && data[`strIngredient${ele}`] !== undefined
        && data[`strIngredient${ele}`] !== '') {
            ingredientsArray.push(data[`strIngredient${ele}`]);
          }
        });
        const { strDrink, strDrinkThumb, strCategory,
          strInstructions, strAlcoholic, idDrink, strTags } = data;
        setProgress({
          title: strDrink,
          img: strDrinkThumb,
          category: strCategory,
          ingredients: ingredientsArray,
          instructions: strInstructions,
        });
        setDoneRecipe({
          id: idDrink,
          type: 'drink',
          nationality: '',
          category: strCategory,
          name: strDrink,
          image: strDrinkThumb,
          doneDate: new Date().toISOString(),
          tags: strTags ? strTags.split(',') : [],
          alcoholicOrNot: strAlcoholic,

        });
      }
    }reqApiDrinks();
  }, []);

  const { category, img, ingredients, instructions, title } = recipeInProgress;
  useEffect(() => {
    if (pathname.includes('meals')) {
      if (JSON.parse(localStorage.getItem('inProgressRecipes')) === null) {
        localStorage
          .setItem('inProgressRecipes', JSON.stringify({
            meals: { [idDaReceita]: [] },
            drinks: {},
          }));
      }
      const allIngredients = JSON.parse(localStorage.getItem('inProgressRecipes'));
      const ingreAll = allIngredients.meals[idDaReceita];
      setArrayIngredients(ingreAll);
    }
    if (pathname.includes('drinks')) {
      if (JSON.parse(localStorage.getItem('inProgressRecipes')) === null) {
        localStorage
          .setItem('inProgressRecipes', JSON.stringify({
            meals: {},
            drinks: { [idDaReceita]: [] },
          }));
      }
      const allIngredients = JSON.parse(localStorage.getItem('inProgressRecipes'));
      const ingreAll = allIngredients.drinks[idDaReceita];
      setArrayIngredients(ingreAll);
    }
  }, []);

  // =============================================================
  function cheecando(ingredient: string) {
    if (pathname.includes('meals')) {
      setMeals({ ingredient, arrayIngredients, idDaReceita });
    }
    if (pathname.includes('drinks')) {
      setDrinks({ ingredient, arrayIngredients, idDaReceita });
    }
    if (arrayIngredients.includes(ingredient)) {
      setArrayIngredients(arrayIngredients.filter((elem: any) => elem !== ingredient));
    } else {
      setArrayIngredients([...arrayIngredients, ingredient]);
    }
  }

  async function CopyMessage() {
    const { protocol, host } = window.location;
    setLinkCopy(true);
    await copy(`${protocol}//${host}/${doneRecipe.type}s/${idDaReceita}`);
  }

  function verification() {
    return arrayIngredients.length === ingredients.length;
  }

  function startRecipe() {
    const recipesInStorage = JSON.parse(localStorage.getItem('doneRecipes') || '[]');
    localStorage.setItem('doneRecipes', JSON
      .stringify([...recipesInStorage, doneRecipe]));

    navigate('/done-recipes');
  }

  return (
    <div>
      <h1 data-testid="recipe-title">{title}</h1>
      <img
        data-testid="recipe-photo"
        src={ img }
        alt={ title }
      />

      <h3 data-testid="recipe-category">{category}</h3>
      {ingredients?.map((ingredient, index) => (
        <div
          key={ index }
          data-testid={ `${index}-ingredient-name-and-measure` }
        >
          <label
            className={ arrayIngredients.includes(ingredient) ? 'container' : 'checkIn' }
            data-testid={ `${index}-ingredient-step` }
          >
            <input
              checked={ arrayIngredients.includes(ingredient) }
              onChange={ () => cheecando(ingredient) }
              type="checkbox"
            />
            <span>{ingredient}</span>
          </label>
        </div>
      ))}
      <h3 data-testid="instructions">{instructions}</h3>
      <button
        disabled={ !verification() }
        data-testid="finish-recipe-btn"
        onClick={ startRecipe }
      >
        Finalizar receita

      </button>
      <ButtonFavoritar
        data-testid="favorite-btn"
        idDaReceita={ idDaReceita }
        pathName={ pathname }
      />

      {/* button compartilhar */}
      <button
        data-testid="share-btn"
        onClick={ () => CopyMessage() }
      >
        {linkCopy && <h3>Link copied!</h3>}
        <img src={ compartilhar } alt="compartilhar" />
      </button>
    </div>
  );
}

export default RecipeInProgress;
