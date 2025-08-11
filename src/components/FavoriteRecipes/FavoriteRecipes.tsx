import clipboardCopy from 'clipboard-copy';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import compartilhar from '../../images/IconShare.png';
import buttonFav from '../../images/IconFavorite.png';
import styles from './FavoriteRecipes.module.css';
import Footer from '../Footer';

type LinkCopyType = Record<string, boolean >;

type DoneRecipesType = {
  alcoholicOrNot: string,
  category: string,
  doneDate: string,
  id: string,
  image: string,
  nationality: string,
  name: string,
  tags: string[],
  type: string,

};

function FavoriteRecipes() {
  const [linkCopy, setLinkCopy] = useState<LinkCopyType>({});
  const copy = clipboardCopy;
  const [valor, setValor] = useState<DoneRecipesType[] >([]);
  const [renderRecipes, setRenderRecipes] = useState<DoneRecipesType[]>([]);
  useEffect(() => {
    const verifyLocalStorage = localStorage.getItem('favoriteRecipes') || '[]';
    const valorRecuperado = JSON.parse(verifyLocalStorage);
    setValor(valorRecuperado);
    setRenderRecipes(valorRecuperado);
    const copyLinkObj = valorRecuperado
      .reduce((acc: any, curr:any) => {
        return { ...acc, [curr.id]: false };
      }, {});
    setLinkCopy(copyLinkObj);
    console.log('loop');
  }, []);
  async function CopyMessage(url: string, id: string) {
    setLinkCopy({ ...linkCopy, [id]: true });
    const { protocol, host } = window.location;
    await copy(`${protocol}//${host}${url}`);
    setTimeout(() => {
      setLinkCopy({ ...linkCopy, [id]: false });
    }, 3000);
  }

  function removeFavorite(recipe:any) {
    const removeItem = valor.filter((item:any) => item !== recipe);
    localStorage.setItem('favoriteRecipes', JSON.stringify(
      removeItem,
    ));
    setValor(removeItem);
    setRenderRecipes(removeItem);
    localStorage.setItem('favoriteRecipes', JSON.stringify(removeItem));
  }

  function filterDrinks() {
    const filterDrink = valor.filter((item) => item.type === 'drink');
    setRenderRecipes(filterDrink);
  }

  function filterMeal() {
    const filter = valor.filter((item) => item.type === 'meal');
    setRenderRecipes(filter);
  }

  return (
    <div className={ styles.backgroundFavorite }>
      <div className={ styles.gradient }>
        <button
          className={ styles.buttonFavorite }
          data-testid="filter-by-all-btn"
          onClick={ () => setRenderRecipes(valor) }
        >
          All

        </button>
        <button
          className={ styles.buttonFavorite }
          data-testid="filter-by-meal-btn"
          onClick={ filterMeal }
        >
          Meals

        </button>
        <button
          className={ styles.buttonFavorite }
          data-testid="filter-by-drink-btn"
          onClick={ filterDrinks }
        >
          Drinks

        </button>
        {renderRecipes.map((item, index) => (
          <div className={ styles.divFormat } key={ index }>
            <Link style={ { textDecoration: 'none' } } to={ `/${item.type}s/${item.id}` }>
              <h1
                className={ styles.titleFavorite }
                data-testid={ `${index}-horizontal-name` }
              >
                {item.name}

              </h1>
            </Link>
            <div className={ styles.formatImageDiv }>
              <Link to={ `/${item.type}s/${item.id}` }>
                <img
                  className={ styles.imageFavorite }
                  data-testid={ `${index}-horizontal-image` }
                  src={ item.image }
                  alt={ item.name }
                />
              </Link>
            </div>
            <div className={ styles.buttonsFavorite }>
              <button
                className={ styles.buttonCopy }
                type="button"
                onClick={
              () => CopyMessage(`/${item.type}s/${item.id}`, `${item.id}`)
}
              >
                {linkCopy[item.id] && <h3>Link copied!</h3>}
                <img
                  className={ styles.buttonCopy }
                  data-testid={ `${index}-horizontal-share-btn` }
                  src={ compartilhar }
                  alt="compartilhar"
                />
              </button>
              <button
                className={ styles.favoriteButton }
                onClick={ () => removeFavorite(item) }
              >
                <img
                  className={ styles.favoriteButtonImage }
                  data-testid={ `${index}-horizontal-favorite-btn` }
                  src={ buttonFav }
                  alt=""
                />
              </button>
            </div>

            <div className={ styles.divNationality }>
              <h3
                className={ styles.categoryLetter }
                data-testid={ `${index}-horizontal-top-text` }
              >
                {item.category}

              </h3>

              <h3
                className={ styles.categoryLetter }
                data-testid={ `${index}-horizontal-top-text` }
              >
                {item.nationality}
                {' '}
                -
                {' '}
                {item.category}
              </h3>
              { item.alcoholicOrNot && (
                <h3
                  data-testid={ `${index}-horizontal-top-text` }
                >
                  {item.alcoholicOrNot}

                </h3>
              )}
            </div>
          </div>
        ))}
        <div className={ styles.footerDiv }>
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default FavoriteRecipes;
// Todos os data-testids estão presentes.
// * O elemento de favoritar a receita deve ter o atributo `data-testid="${index}-horizontal-favorite-btn"`.
