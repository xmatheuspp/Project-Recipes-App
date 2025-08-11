import React from 'react';
import { vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import useEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { clear } from '@testing-library/user-event/dist/types/utility';
import App from '../App';
import ProviderApp from '../Context/Provider';
import MockFetchMeals from './Mocks/MockFetchMeals';

describe('testar a funcionalidade do App de Receitas', () => {
  const emailInput = 'email-input';
  const passInput = 'password-input';
  const loginButton = 'login-submit-btn';
  const email = 'email@mail.com';
  const searchTOPbtn = 'search-top-btn';
  const ingredientRadio = 'ingredient-search-radio';
  const execBtn = 'exec-search-btn';
  const inputToSearch = 'search-input';
  const radioFirstL = 'first-letter-search-radio';
  afterEach(() => vi.clearAllMocks());
  test('verificar os inputs de email e senha, na tela de login', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    // vi.spyOn(global, 'fetch').mockResolvedValueOnce({
    //   json: async () => MockFetchMeals,
    // } as Response);

    const inputEmail = screen.getByTestId(emailInput);
    const inputPass = screen.getByTestId(passInput);
    const buttonLogin = screen.getByTestId(loginButton);

    expect(buttonLogin).toBeDisabled();

    await useEvent.type(inputEmail, email);
    await useEvent.type(inputPass, '1234567');
    expect(buttonLogin).not.toBeDisabled();
    await useEvent.click(buttonLogin);

    const buttonProfile = screen.getByTestId('profile-top-btn');
    const buttonShowSearch = screen.getByTestId(searchTOPbtn);
    const radioIngredient = screen.getByTestId(ingredientRadio);
    const radioName = screen.getByTestId('name-search-radio');
    const radioFirstLetter = screen.getByTestId(radioFirstL);
    const buttonToSearch = screen.getByTestId(execBtn);

    expect(screen.getByTestId('page-title')).toBeInTheDocument();

    await useEvent.click(buttonShowSearch);

    const inputType = screen.getByTestId(inputToSearch);

    await useEvent.click(radioName);
    await useEvent.click(radioFirstLetter);
    await useEvent.click(radioIngredient);
    await useEvent.type(inputType, 'egg');
    await useEvent.click(buttonToSearch);
    await useEvent.click(buttonProfile);

    expect(screen.getByTestId('page-title')).toBeInTheDocument();
    expect(screen.getByTestId('profile-top-btn')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: email })).toBeInTheDocument();
  });

  test('verificar se ao pesquisar uma comida, muda para outra rota', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    // vi.spyOn(global, 'fetch').mockResolvedValueOnce({
    //   json: async () => MockFetchMeals,
    // } as Response);

    await useEvent.type(screen.getByTestId(emailInput), email);
    await useEvent.type(screen.getByTestId(passInput), '1234567');
    await useEvent.click(screen.getByTestId(loginButton));

    await useEvent.click(await screen.findByTestId(searchTOPbtn));

    expect(screen.getByText('Meals')).toBeInTheDocument();
    expect(screen.getByText('Ingredient')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('First letter')).toBeInTheDocument();
    expect(screen.getByText('buscar')).toBeInTheDocument();

    await screen.findByText('Corba');

    await useEvent.click(await screen.findByTestId(ingredientRadio));
    await useEvent.type(screen.getByTestId(execBtn), 'potato');
    await useEvent.click(await screen.findByTestId(execBtn));
    screen.debug();
  });
  test('verifica rota de favoritos', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/favorite-recipes'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    expect(screen.getByText('Favorite Recipes')).toBeInTheDocument();
  });
  test('verifica rota de done-recipes', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/done-recipes'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    expect(screen.getByText('Done Recipes')).toBeInTheDocument();
  });
  test('verifica se muda a rota ao passar um drink', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    await useEvent.type(screen.getByTestId(emailInput), email);
    await useEvent.type(screen.getByTestId(passInput), '1234567');
    await useEvent.click(screen.getByTestId(loginButton));
    const buttonShowSearch = screen.getByTestId(searchTOPbtn);
    const radioIngredient = screen.getByTestId(ingredientRadio);
    const buttonToSearch = screen.getByTestId(execBtn);

    await useEvent.click(screen.getByTestId('drinks-bottom-btn'));
    await useEvent.click(buttonShowSearch);

    const inputType = screen.getByTestId(inputToSearch);

    await useEvent.click(radioIngredient);
    await useEvent.type(inputType, 'vodka');
    await useEvent.click(buttonToSearch);
<<<<<<< HEAD
=======
    expect(screen.getByRole('heading', { name: /Drinks/ })).toBeInTheDocument();
>>>>>>> 7b9429235b4619bc5f50d04ed089caf2785606a4
  });
  test('verifica o first letter e o name', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    // vi.spyOn(global, 'fetch').mockResolvedValueOnce({
    //   json: async () => MockFetchMeals,
    // } as Response);

    await useEvent.type(screen.getByTestId(emailInput), email);
    await useEvent.type(screen.getByTestId(passInput), '1234567');
    await useEvent.click(screen.getByTestId(loginButton));

    await screen.findByText('Corba');
    await useEvent.click(await screen.findByTestId(searchTOPbtn));
    await useEvent.click(screen.getByTestId(radioFirstL));

<<<<<<< HEAD
    await useEvent.click(radioFirstLetter);
    await useEvent.type(inputType, 'v');
    await useEvent.click(buttonToSearch);
=======
    await useEvent.type(screen.getByTestId(inputToSearch), 'v');
    await useEvent.click(screen.getByTestId(execBtn));
    expect(await screen.findByText('Vegan Lasagna')).toBeInTheDocument();
>>>>>>> 7b9429235b4619bc5f50d04ed089caf2785606a4
  });
});
