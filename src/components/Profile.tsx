import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Profile.module.css';

function Profile() {
  const [user, setUser] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('user') || '[]');
    setUser(users.email);
  }, []);

  function doneRecipe() {
    navigate('/done-recipes');
  }
  function favoriteRecipe() {
    navigate('/favorite-recipes');
  }
  function logout() {
    localStorage.clear();
    navigate('/');
  }
  return (
    <div className={ styles.containerProfile }>
      <h1 data-testid="profile-email">{user}</h1>
      <button
        className={ styles.containerButtonProfile }
        type="button"
        onClick={ doneRecipe }
        data-testid="profile-done-btn"
      >
        {' '}
        Done Recipes

      </button>
      <button
        className={ styles.containerButtonProfile }
        data-testid="profile-favorite-btn"
        type="button"
        onClick={ favoriteRecipe }
      >
        Favorite Recipes
      </button>

      <button
        className={ styles.containerButtonProfile }
        data-testid="profile-logout-btn"
        type="button"
        onClick={ logout }
      >
        Logout
      </button>
    </div>
  );
}
export default Profile;
