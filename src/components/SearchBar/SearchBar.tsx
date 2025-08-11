import { useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import search from '../../images/LupaSearchBar.png';
import ContextApp from '../../Context/ContextApp';
import styles from './SearchBar.module.css';

import {
  IngredientMeals,
  FirstLetterMeals,
  NameIngredientMeals,
} from '../../apiSearch.ts/FetchMealsAPI';
import {
  IngredientDrink,
  NameIngredientDrink,
  FirstLetterDrink,
} from '../../apiSearch.ts/FetchDrinksAPI';

function SearchBar() {
  const { setDrinksData, setMealsData } = useContext(ContextApp);
  const [showInput, setShowInput] = useState(false);
  const [formData, setFormData] = useState({
    radios: '',
    searchValue: '',
  });
  const { radios, searchValue } = formData;
  function handleInputsRadios(event:
  React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  const { pathname } = useLocation();

  const navigate = useNavigate();

  function redirectToDetails(data:any, mealsOrDrink:string) {
    if (data) {
      if (data.length === 1 && mealsOrDrink === 'meals') {
        navigate(`/meals/${data[0].idMeal}`);
      }
      if (data.length === 1 && mealsOrDrink === 'drinks') {
        navigate(`/drinks/${data[0].idDrink}`);
      }
    }
  }
  function messageAlert(data:any) {
    if (!data) {
    // Se não houver refeições na resposta, exibe um alerta
      return window.alert('Sorry, we haven\'t found any recipes for these filters.');
      // return [];
    }
  }

  async function requestAPI() {
    let data;
    let mealsOrDrink; if (radios === 'firstLetter' && searchValue.length > 1) {
      return window.alert('Your search must have only 1 (one) character');
    } if (pathname === '/meals') {
      switch (radios) {
        case 'name': data = await NameIngredientMeals(searchValue);

          mealsOrDrink = 'meals';
          messageAlert(data);
          redirectToDetails(data, mealsOrDrink);
          setMealsData(data);
          break; case 'ingredient':
          data = await IngredientMeals(searchValue);
          mealsOrDrink = 'meals';
          messageAlert(data);
          redirectToDetails(data, mealsOrDrink);
          setMealsData(data);
          break; default: data = await FirstLetterMeals(searchValue);
          mealsOrDrink = 'meals';
          redirectToDetails(data, mealsOrDrink);
          setMealsData(data);
          messageAlert(data);
          break;
      }
    } else {
      switch (radios) {
        case 'name':
          data = await NameIngredientDrink(searchValue);
          mealsOrDrink = 'drinks';
          redirectToDetails(data, mealsOrDrink);
          setDrinksData(data);
          messageAlert(data);
          break; case 'ingredient':
          data = await IngredientDrink(searchValue);
          mealsOrDrink = 'drinks';
          redirectToDetails(data, mealsOrDrink);
          setDrinksData(data);
          messageAlert(data);
          break; default:
          data = await FirstLetterDrink(searchValue);
          mealsOrDrink = 'drinks';
          redirectToDetails(data, mealsOrDrink);
          setDrinksData(data);
          messageAlert(data);
          break;
      }
    }
    console.log(data);
  }
  return (
    <div className={ styles.styleSearchBar }>
      {showInput
        && <input
          className={ styles.searchInput }
          data-testid="search-input"
          type="text"
          name="searchValue"
          onChange={ handleInputsRadios }
          value={ searchValue }
          placeholder="Pesquisar"
        />}
      <button
        className={ styles.imageSearchButton }
        onClick={ () => setShowInput(!showInput) }
      >
        <img
          className={ styles.imgSearch }
          data-testid="search-top-btn"
          src={ search }
          alt="search"
        />

      </button>

      <div className={ styles.divRadios }>
        <label htmlFor="ingredient" className={ styles.labelRadio }>Ingredient</label>
        <input
          className={ styles.inputRadio }
          data-testid="ingredient-search-radio"
          value="ingredient"
          checked={ radios === 'ingredient' }
          onChange={ handleInputsRadios }
          type="radio"
          name="radios"
          id="ingredient"
        />
      </div>
      <div className={ styles.divRadios }>
        <label htmlFor="name" className={ styles.labelRadio }>Name</label>
        <input
          className={ styles.inputRadio }
          data-testid="name-search-radio"
          value="name"
          checked={ radios === 'name' }
          onChange={ handleInputsRadios }
          type="radio"
          name="radios"
          id="name"
        />
      </div>
      <div className={ styles.divRadios }>
        <label htmlFor="firstLetter" className={ styles.labelRadio }>First letter</label>
        <input
          className={ styles.inputRadio }
          data-testid="first-letter-search-radio"
          value="firstLetter"
          checked={ radios === 'firstLetter' }
          onChange={ handleInputsRadios }
          type="radio"
          name="radios"
          id="firstLetter"
        />
      </div>
      <button
        className={ styles.ButtonBuscar }
        type="button"
        data-testid="exec-search-btn"
        onClick={ requestAPI }
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
