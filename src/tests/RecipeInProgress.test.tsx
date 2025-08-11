<<<<<<< HEAD
// import React from 'react';
// import { render, screen } from '@testing-library/react';
// import { vi } from 'vitest';
// import RecipeInProgress from '../components/RecipeInProgress';
// import { SearchDrinksById } from '../services/cocktailAPI';

// describe('RecipeInProgress', () => {
//   test('should update state correctly when ingredient is checked', () => {
//     const setMeals = vi.fn();
//     const setDrinks = vi.fn();
//     const setArrayIngredients = vi.fn();
//     const ingredient = 'potato';
//     const arrayIngredients = ['potato', 'onion'];
//     const idDaReceita = '123';
//     const pathname = '/meals';

//     render(
//       <RecipeInProgress
//         setMeals={ setMeals }
//         setDrinks={ setDrinks }
//         setArrayIngredients={ setArrayIngredients }
//         ingredient={ ingredient }
//         arrayIngredients={ arrayIngredients }
//         idDaReceita={ idDaReceita }
//         pathname={ pathname }
//       />,
//     );

//     const checkbox = screen.getByLabelText(ingredient);

//     // Check the ingredient
//     checkbox.click();

//     expect(setMeals).toHaveBeenCalledWith({ ingredient, arrayIngredients, idDaReceita });
//     expect(setArrayIngredients).toHaveBeenCalledWith(['onion']);
//     expect(setDrinks).not.toHaveBeenCalled();

//     // Uncheck the ingredient
//     checkbox.click();

//     expect(setArrayIngredients).toHaveBeenCalledWith(['potato', 'onion']);
//   });
// });

// vi.mock('../services/cocktailAPI');

// describe('RecipeInProgress', () => {
//   test('should update state correctly when ingredient is checked', async () => {
//     const setMeals = vi.fn();
//     const setDrinks = vi.fn();
//     const setArrayIngredients = vi.fn();
//     const idDaReceita = '123';
//     const pathname = '/drinks';

//     SearchDrinksById.mockResolvedValueOnce({
//       strDrink: 'Margarita',
//       strDrinkThumb: 'https://www.thecocktaildb.com/images/media/drink/5noda61589575158.jpg',
//       strCategory: 'Ordinary Drink',
//       strInstructions: 'Rub the rim of the glass with the lime slice to make the salt stick to it. Take care to moisten..',
//       strAlcoholic: 'Alcoholic',
//       idDrink: '11007',
//       strIngredient1: 'Tequila',
//       strIngredient2: 'Triple sec',
//       strIngredient3: 'Lime juice',
//       strIngredient4: 'Salt',
//       strIngredient5: null,
//       strIngredient6: null,
//       strIngredient7: null,
//       strIngredient8: null,
//       strIngredient9: null,
//       strIngredient10: null,
//       strIngredient11: null,
//       strIngredient12: null,
//       strIngredient13: null,
//       strIngredient14: null,
//       strIngredient15: null,
//       strMeasure1: '1 1/2 oz ',
//       strMeasure2: '1/2 oz ',
//       strMeasure3: '1 oz ',
//       strMeasure4: null,
//       strMeasure5: null,
//       strMeasure6: null,
//       strMeasure7: null,
//       strMeasure8: null,
//       strMeasure9: null,
//       strMeasure10: null,
//       strMeasure11: null,
//       strMeasure12: null,
//       strMeasure13: null,
//       strMeasure14: null,
//       strMeasure15: null,
//       strTags: 'IBA,ContemporaryClassic',
//     });

//     render(
//       <RecipeInProgress
//         setMeals={ setMeals }
//         setDrinks={ setDrinks }
//         setArrayIngredients={ setArrayIngredients }
//         idDaReceita={ idDaReceita }
//         pathname={ pathname }
//       />,
//     );

//     await screen.findByText('Margarita');

//     expect(SearchDrinksById).toHaveBeenCalledWith(idDaReceita);

//     expect(setMeals).not.toHaveBeenCalled();
//     expect(setDrinks).not.toHaveBeenCalled();

//     expect(setProgress).toHaveBeenCalledWith({
//       title: 'Margarita',
//       img: 'https://www.thecocktaildb.com/images/media/drink/5noda61589575158.jpg',
//       category: 'Ordinary Drink',
//       ingredients: ['Tequila', 'Triple sec', 'Lime juice'],
//       instructions: 'Rub the rim of the glass with the lime slice to make the salt stick to it. Take care to moisten..',
//     });

//     expect( setDoneRecipe ).toHaveBeenCalledWith({
//       id: '11007',
//       type: 'drink',
//       nationality: '',
//       category: 'Ordinary Drink',
//       name: 'Margarita',
//       image: 'https://www.thecocktaildb.com/images/media/drink/5noda61589575158.jpg',
//       doneDate: expect.any(String),
//       tags: ['IBA', 'ContemporaryClassic'],
//       alcoholicOrNot: 'Alcoholic',
//     });
//   });
// });
=======
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { render } from '@testing-library/react';
import { s } from 'vitest/dist/types-e3c9754d';
import clipboardCopy from 'clipboard-copy';
import ProviderApp from '../Context/Provider';
import App from '../App';

describe('teste para o RecipeInProgress', () => {
  test('teste o comportamento para o meals in Progress', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn() } });
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    userEvent.setup({
      writeToClipboard: true,
    });
    const favBtn = 'favorite-btn';
    await userEvent.type(screen.getByTestId('email-input'), 'email@mail.com');
    await userEvent.type(screen.getByTestId('password-input'), '12345566');
    await userEvent.click(screen.getByTestId('login-submit-btn'));

    expect(await screen.findByText('Corba')).toBeInTheDocument();

    await userEvent.click(screen.getByTestId('0-card-img'));

    expect(await screen.findByTestId('share-btn')).toBeInTheDocument();

    await userEvent.click(await screen.findByTestId('share-btn'));
    expect(await screen.findByRole('heading', { name: 'Link copied!' })).toBeInTheDocument();
    expect(clipboardCopy).toBeTruthy();
    console.log(await navigator.clipboard.readText());

    expect(await navigator.clipboard.readText()).toBe('http://localhost:3000/meals/52977');

    expect(await screen.findByTestId(favBtn)).toBeInTheDocument();
    await userEvent.click(screen.getByTestId(favBtn));
    await userEvent.click(await screen.findByTestId('start-recipe-btn'));
    expect(await screen.findByText(/Lentils/)).toBeInTheDocument();

    await userEvent.click(await screen.findByTestId('0-ingredient-step'));

    const finallyBtn = screen.getByTestId('finish-recipe-btn');
    expect(finallyBtn).toBeDisabled();

    const ingre12 = '12-ingredient-step';
    await userEvent.click(await screen.findByTestId('1-ingredient-step'));
    await userEvent.click(await screen.findByTestId('2-ingredient-step'));
    await userEvent.click(await screen.findByTestId('3-ingredient-step'));
    await userEvent.click(await screen.findByTestId('4-ingredient-step'));
    await userEvent.click(await screen.findByTestId('5-ingredient-step'));
    await userEvent.click(await screen.findByTestId('6-ingredient-step'));
    await userEvent.click(await screen.findByTestId('7-ingredient-step'));
    await userEvent.click(await screen.findByTestId('8-ingredient-step'));
    await userEvent.click(await screen.findByTestId('9-ingredient-step'));
    await userEvent.click(await screen.findByTestId('10-ingredient-step'));
    await userEvent.click(await screen.findByTestId('11-ingredient-step'));
    await userEvent.click(await screen.findByTestId(ingre12));

    expect(finallyBtn).not.toBeDisabled();
    await userEvent.click(await screen.findByTestId(ingre12));
    expect(finallyBtn).toBeDisabled();
    await userEvent.click(await screen.findByTestId(ingre12));
    await userEvent.click(finallyBtn);
    expect(await screen.findByRole('heading', { name: 'Done Recipes' })).toBeInTheDocument();
  });
  test('teste o comportamento para o drinks in Progress', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn() } });
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    userEvent.setup({
      writeToClipboard: true,
    });
    const favBtn = 'favorite-btn';
    await userEvent.type(screen.getByTestId('email-input'), 'email@mail.com');
    await userEvent.type(screen.getByTestId('password-input'), '12345566');
    await userEvent.click(screen.getByTestId('login-submit-btn'));

    expect(await screen.findByText('Corba')).toBeInTheDocument();

    await userEvent.click(screen.getByTestId('drinks-bottom-btn'));

    expect(await screen.findByText('GG')).toBeInTheDocument();

    await userEvent.click(screen.getByTestId('1-card-img'));

    expect(await screen.findByTestId('share-btn')).toBeInTheDocument();
    await userEvent.click(await screen.findByTestId('share-btn'));
    expect(await screen.findByRole('heading', { name: 'Link copied!' })).toBeInTheDocument();

    expect(clipboardCopy).toBeTruthy();
    expect(await navigator.clipboard.readText()).toBe('http://localhost:3000/drinks/15997');
    expect(await screen.findByTestId(favBtn)).toBeInTheDocument();
    await userEvent.click(screen.getByTestId(favBtn));
    await userEvent.click(await screen.findByTestId('start-recipe-btn'));
    expect(await screen.findByText(/Ice/)).toBeInTheDocument();

    await userEvent.click(await screen.findByTestId('0-ingredient-step'));

    const finallyBtn = screen.getByTestId('finish-recipe-btn');
    expect(finallyBtn).toBeDisabled();
    const ingre2 = '2-ingredient-step';
    await userEvent.click(await screen.findByTestId('1-ingredient-step'));
    await userEvent.click(await screen.findByTestId(ingre2));

    expect(finallyBtn).not.toBeDisabled();
    await userEvent.click(await screen.findByTestId(ingre2));
    expect(finallyBtn).toBeDisabled();
    await userEvent.click(await screen.findByTestId(ingre2));
    await userEvent.click(finallyBtn);
    expect(await screen.findByRole('heading', { name: 'Done Recipes' })).toBeInTheDocument();
  });
});
>>>>>>> 7b9429235b4619bc5f50d04ed089caf2785606a4
