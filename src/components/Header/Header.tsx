import { useLocation, useNavigate } from 'react-router-dom';
import profile from '../../images/imageLogo.svg';
import SearchBar from '../SearchBar/SearchBar';
import styles from './Header.module.css';

function Header() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  function handleProfileClick() {
    navigate('/profile');
  }

  return (
    <div className={ styles.styleHeader }>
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

      <h1 data-testid="page-title" className={ styles.h1title }>
        {pathname.charAt(1)
          .toUpperCase() + pathname.slice(2)}

      </h1>
      <SearchBar />
    </div>
  );
}
export default Header;
