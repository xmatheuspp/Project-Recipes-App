export type DrinkType = {
  idDrink: string,
  strDrink: string,
  strDrinkThumb :string,
};

export type MealsType = {
  idMeal: string,
  strMealThumb:string,
  strMeal:string,
  strCategory: string,
};

export type DataType = {
  data:MealsType[] | DrinkType[],
};

export type ContextAppType = {
  meals: MealsType[],
  drinks:DrinkType[],
  setMealsData: (data : MealsType[]) => void,
  setDrinksData:(data : DrinkType[]) => void,
  setRecomendation: (name:string) => void,
  recomendation: MealsType [] | DrinkType[];
  favData: FavoriteRecipesTypes[];
  setFavData: (data: FavoriteRecipesTypes[]) => void;
  // setPathnameDetail:(pathname: string) => void,
};

export type InProgressRecipesTypes = {
  meals: {
    id:string,
  },
  drinks:{
    id:string
  },
};

export type FavoriteRecipesTypes = {
  id: string,
  type: string,
  nationality: string,
  category: string,
  alcoholicOrNot: string,
  name: string,
  image: string,

};

export type CurrentRecipeType = {
  img: string,
  title: string,
  category: string,
  ingredients: string[],
  instructions: string,
  video?: string | null,
  alcoholic?: string | null,
};
export type DoneRecipesTypes = {
  id: string,
  type: string,
  nationality: string,
  category: string,
  alcoholicOrNot: string,
  name: string,
  image: string,
  doneDate: string,
  tags: string | [],

};

export type DoneRecipesType = {
  alcoholicOrNot: string,
  category: string,
  doneDate: string,
  id: string,
  image: string,
  nationality: string,
  name: string,
  tags: string[],
  type: string,

};
export type LinkCopyType = Record<string, boolean >;
