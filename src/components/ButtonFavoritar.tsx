import { useContext, useEffect, useState } from 'react';
import buttonFav from '../images/blackHeartIcon.svg';
import buttonNotFav from '../images/whiteHeartIcon.svg';
import { SearchDrinksById } from '../apiSearch.ts/FetchDrinksAPI';
import { SearchMealsById } from '../apiSearch.ts/FetchMealsAPI';
import ContextApp from '../Context/ContextApp';
import styles from './ButtonsStyle.module.css';

type ButtonPropsType = {
  idDaReceita: string | undefined,
  pathName:string,
  id?: string | boolean
};

type FavoriteRecipesTypes = {
  id: string,
  type: string,
  nationality: string,
  category: string,
  alcoholicOrNot: string,
  name: string,
  image: string,

};

type RecipeType = {
  id: string | undefined
  type: string,
  nationality: string,
  category: string,
  alcoholicOrNot: string,
  name: string,
  image: string,
};

function ButtonFavoritar({ idDaReceita, pathName, id = false }
:ButtonPropsType) {
  const [favoriteButton, setFavoriteButton] = useState<true | false>();
  const { setFavData } = useContext(ContextApp);
  const [recipe, setRecipe] = useState({} as RecipeType);
  const [favRecipes, setFavRecipes] = useState<FavoriteRecipesTypes[]>([]);
  // console.log(favRecipes);

  useEffect(() => {
    let verifyLocalStorage = localStorage.getItem('favoriteRecipes') || '[]';
    if (JSON.parse(verifyLocalStorage) === null) {
      localStorage
        .setItem('favoriteRecipes', JSON.stringify([]));
    }
    verifyLocalStorage = localStorage.getItem('favoriteRecipes') || '[]';
    const getFavoritesRecipes = JSON.parse(verifyLocalStorage);
    setFavRecipes(getFavoritesRecipes);
    setFavData(getFavoritesRecipes);

    async function getRecipe() {
      if (pathName.includes('/meals')) {
        const getRecipeApi = await SearchMealsById(idDaReceita);
        const { strArea, strCategory, strMeal, strMealThumb } = getRecipeApi;
        setRecipe({
          id: idDaReceita,
          type: 'meal',
          nationality: strArea,
          category: strCategory,
          alcoholicOrNot: '',
          name: strMeal,
          image: strMealThumb,
        });
      }
      if (pathName.includes('/drinks')) {
        const getRecipeApi = await SearchDrinksById(idDaReceita);
        const { strCategory, strDrink,
          strDrinkThumb, strAlcoholic } = getRecipeApi;
        setRecipe({
          id: idDaReceita,
          type: 'drink',
          nationality: '',
          category: strCategory,
          alcoholicOrNot: strAlcoholic,
          name: strDrink,
          image: strDrinkThumb,
        });
      }
      const favoritos = JSON.parse(localStorage.getItem('favoriteRecipes') || '[]');
      const favoriteVerifier = favoritos.some((item: any) => item.id === idDaReceita);
      setFavoriteButton(favoriteVerifier);
    }

    getRecipe();
  }, []);

  function setFavorite() {
    if (!favoriteButton) {
      localStorage.setItem('favoriteRecipes', JSON.stringify(
        [...favRecipes, recipe],
      ));
      const getFavoritesRecipes = JSON.parse(
        localStorage.getItem('favoriteRecipes') || '[]',
      );
      setFavRecipes(getFavoritesRecipes);
      setFavoriteButton(!favoriteButton);
    } else {
      const removeItem = favRecipes.filter((item:any) => item.id !== idDaReceita);
      localStorage.setItem('favoriteRecipes', JSON.stringify(
        removeItem,
      ));

      setFavRecipes(removeItem);
      setFavoriteButton(!favoriteButton);
    }
  }

  return (
    <div>

      {id ? (
        <button
          onClick={ setFavorite }
          className={ styles.favoriteButton }
        >
          { favoriteButton
            ? <img
                className={ styles.favoriteButtonImage }
                data-testid={ id }
                src={ buttonFav }
                alt=""
            />
            : <img
                className={ styles.favoriteButtonImage }
                data-testid={ id }
                src={ buttonNotFav }
                alt=""
            />}
        </button>
      )
        : (
          <button
            className={ styles.favoriteButton }
            onClick={ setFavorite }
          >
            { favoriteButton
              ? <img
                  className={ styles.favoriteButtonImage }
                  data-testid="favorite-btn"
                  src={ buttonFav }
                  alt=""
              />
              : <img
                  className={ styles.favoriteButtonImage }
                  data-testid="favorite-btn"
                  src={ buttonNotFav }
                  alt=""
              />}
          </button>)}
    </div>
  );
}
export default ButtonFavoritar;
