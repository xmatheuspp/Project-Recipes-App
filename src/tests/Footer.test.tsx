import { MemoryRouter } from 'react-router-dom';
import { screen } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { render } from '@testing-library/react';
import ProviderApp from '../Context/Provider';
import App from '../App';

describe('teste para o Footer', () => {
  test('teste o comportamento para o footer meals/drinks', async () => {
    render(
      <ProviderApp>
        <MemoryRouter initialEntries={ ['/meals'] }>
          <App />
        </MemoryRouter>
      </ProviderApp>,
    );
    expect(await screen.findByText('Corba')).toBeInTheDocument();

    await userEvent.click(screen.getByTestId('drinks-bottom-btn'));

    expect(await screen.findByRole('heading', { name: /drinks/i })).toBeInTheDocument();
    expect(await screen.findByText('GG')).toBeInTheDocument();

    await userEvent.click(screen.getByTestId('meals-bottom-btn'));

    expect(await screen.findByRole('heading', { name: /meals/i })).toBeInTheDocument();
  });
});
