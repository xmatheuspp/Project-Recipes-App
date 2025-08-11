import { MemoryRouter } from 'react-router-dom';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { render } from '@testing-library/react';
import ProviderApp from '../Context/Provider';
import App from '../App';

describe('', () => {
  test('', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    userEvent.setup();
    const favBtn = 'favorite-btn';
    await userEvent.type(screen.getByTestId('email-input'), 'email@mail.com');
    await userEvent.type(screen.getByTestId('password-input'), '12345566');
    await userEvent.click(screen.getByTestId('login-submit-btn'));

    expect(await screen.findByText('Corba')).toBeInTheDocument();

    await userEvent.click(screen.getByTestId('0-card-img'));

    expect(await screen.findByTestId('share-btn')).toBeInTheDocument();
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

    const allBtn = screen.getByTestId('filter-by-all-btn');
    const mealBtn = screen.getByTestId('filter-by-meal-btn');
    const drinkBtn = screen.getByTestId('filter-by-drink-btn');
    // expect(screen.getByTestId)

    // await userEvent.click(await screen.findByTestId('drinks-bottom-btn'));
    // expect(await screen.findByText('GG')).toBeInTheDocument();

    // await userEvent.click(screen.getByTestId('1-card-img'));

    // expect(await screen.findByText('GG')).toBeInTheDocument();

    // expect(await screen.findByTestId(favBtn)).toBeInTheDocument();
    // await userEvent.click(screen.getByTestId(favBtn));

    // await userEvent.click(await screen.findByTestId('start-recipe-btn'));

    // expect(await screen.findByText('Ordinary Drink')).toBeInTheDocument();

    // await userEvent.click(await screen.findByTestId('0-ingredient-step'));
    // await userEvent.click(await screen.findByTestId('1-ingredient-step'));
    // await userEvent.click(await screen.findByTestId('2-ingredient-step'));
    // expect(finallyBtn).not.toBeDisabled();
    // await userEvent.click(finallyBtn);
    // await userEvent.click(await screen.findByTestId('finish-recipe-btn'));
    screen.debug();
  });
});
