import { useNavigate } from 'react-router-dom';
import drinkIcon from '../../images/testeDrinkIcon.png';
import mealIcon from '../../images/imageMeals.svg';
import styles from './Footer.module.css';

function Footer() {
  const navigate = useNavigate();

  function redirectMeals() {
    navigate('/meals');
  }
  function redirectDrink() {
    navigate('/drinks');
  }
  return (
    <div
      className={ styles.FooterContainer }
      data-testid="footer"
    >
      <button
        className={ styles.buttonFooter }
        type="button"
        onClick={ redirectDrink }
      >
        <img
          className={ styles.imgFooterDrink }
          data-testid="drinks-bottom-btn"
          src={ drinkIcon }
          alt="drinks"
        />

      </button>
      <button
        className={ styles.buttonFooter }
        type="button"
        onClick={ redirectMeals }
      >
        <img
          className={ styles.imgFooterMeals }
          data-testid="meals-bottom-btn"
          src={ mealIcon }
          alt="meals"
        />
      </button>
    </div>
  );
}
export default Footer;
