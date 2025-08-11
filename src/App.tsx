import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom';

import Layout from './components/Layout/Layout';
import Drinks from './components/Drinks/Drinks';
import LayoutNoIconSearch from './components/LayoutNoIconSearch';
import Profile from './components/Profile';
import FavoriteRecipes from './components/FavoriteRecipes/FavoriteRecipes';
import RecipeDetails from './components/RecipeDetails/RecipeDetails';
import RecipeInProgress from './components/RecipeInProgress';
import DoneRecipes from './components/DoneRecipes';

import Meals from './components/Meals/Meals';
import Login from './components/Login';
import SearchBar from './components/SearchBar/SearchBar';

function App() {
  return (
    <Routes>
      <Route path="/" element={ <Login /> } />
      <Route path="/meals/:idDaReceita" element={ <RecipeDetails /> } />
      <Route path="/drinks/:idDaReceita" element={ <RecipeDetails /> } />

      <Route path="/meals/:idDaReceita/in-progress" element={ <RecipeInProgress /> } />

      <Route path="/drinks/:idDaReceita/in-progress" element={ <RecipeInProgress /> } />

      <Route element={ <Layout /> }>
        <Route path="/meals" element={ <Meals /> } />
        <Route path="/drinks" element={ <Drinks /> } />
      </Route>
      <Route element={ <LayoutNoIconSearch /> }>
        <Route path="/profile" element={ <Profile /> } />
        <Route path="/done-recipes" element={ <DoneRecipes /> } />

        <Route path="/favorite-recipes" element={ <FavoriteRecipes /> } />

      </Route>

    </Routes>
  );
}

export default App;
