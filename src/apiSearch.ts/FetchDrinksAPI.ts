const API_INGREDIENT = 'https://www.thecocktaildb.com/api/json/v1/1/filter.php?i=';

const NAME_API = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s=';

const FIRST_API = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?f=';

const ID_API = 'https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=';

export async function IngredientDrink(ingredient: string) {
  const response = await fetch(`${API_INGREDIENT}${ingredient}`);
  const data = await response.json();
  return data.drinks;
}

export async function NameIngredientDrink(nameIngredient: string) {
  const response = await fetch(`${NAME_API}${nameIngredient}`);
  const data = await response.json();
  return data.drinks;
}

export async function FirstLetterDrink(letra: string) {
  const response = await fetch(`${FIRST_API}${letra}`);
  const data = await response.json();
  return data.drinks;
}

export async function DrinksFetch() {
  const response = await fetch('https://www.thecocktaildb.com/api/json/v1/1/search.php?s=');
  const data = await response.json();
  return data.drinks;
}

export async function SearchDrinksById(id:string | undefined) {
  const response = await fetch(`${ID_API}${id}`);
  const data = await response.json();
  return data.drinks[0];
}
