import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProviderApp from '../Context/Provider';
import App from '../App';

describe('teste para Details Recipe', () => {
  test('teste os detalhes para MEALS', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/meals'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    expect(await screen.findByText('Corba')).toBeInTheDocument();

    await userEvent.click(await screen.findByTestId('0-card-img'));

    expect(await screen.findByText('GG')).toBeInTheDocument();
    expect(await screen.findByTestId('0-ingredient-name-and-measure')).toBeInTheDocument();
    expect(await screen.findByTestId('recipe-title')).toBeInTheDocument();
  });
  test('teste os detalhes para DRINKS', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/meals'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    expect(await screen.findByText('Corba')).toBeInTheDocument();

    await userEvent.click(await screen.findByTestId('drinks-bottom-btn'));

    expect(await screen.findByText('A1')).toBeInTheDocument();
    await userEvent.click(await screen.findByTestId('1-card-img'));
    expect(await screen.findByTestId('0-recommendation-title')).toBeInTheDocument();
    expect(await screen.findByText('Optional alcohol')).toBeInTheDocument();
  });
});
