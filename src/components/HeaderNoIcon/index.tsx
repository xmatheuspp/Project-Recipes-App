import { useLocation, useNavigate } from 'react-router-dom';
import profile from '../../images/imageLogo.svg';
import styles from './HeaderNoIcon.module.css';

function HeaderNoIcon() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  function handleProfileClick() {
    navigate('/profile');
  }
  let pageTitle;

  switch (pathname) {
    case '/done-recipes':
      pageTitle = 'Done Recipes';
      break;
    case '/profile':
      pageTitle = 'Profile';
      break;
    default:
      pageTitle = 'Favorite Recipes';
  }

  return (
    <div className={ `${styles.styleHeader} ${styles.backgroundFavorite}` }>
      <button
        className={ styles.buttonHeader }
        type="button"
        onClick={ handleProfileClick }
      >
        <img
          className={ styles.imgButton }
          data-testid="profile-top-btn"
          src={ profile }
          alt="profile"
        />

      </button>
      <h1 className={ styles.h1title } data-testid="page-title">{pageTitle}</h1>
    </div>
  );
}

export default HeaderNoIcon;
