import clipboardCopy from 'clipboard-copy';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import compartilhar from '../images/shareIcon.svg';
import { DoneRecipesType, LinkCopyType } from '../types';

function DoneRecipes() {
  const [linkCopy, setLinkCopy] = useState<LinkCopyType>({});
  const copy = clipboardCopy;

  const [valor, setValor] = useState<DoneRecipesType[] >([]);
  const [renderRecipes, setRenderRecipes] = useState<DoneRecipesType[]>([]);

  useEffect(() => {
    const valorRecuperado = JSON.parse(localStorage.getItem('doneRecipes') || '[]');
    setValor(valorRecuperado);
    setRenderRecipes(valorRecuperado);
    const copyLinkObj = valorRecuperado
      .reduce((acc: any, curr:any) => {
        return { ...acc, [curr.id]: false };
      }, {});
    setLinkCopy(copyLinkObj);
  }, []);
  // ${window.location.protocol}//${window.location.host}/
  async function CopyMessage(url: string, id: string) {
    setLinkCopy({ ...linkCopy, [id]: true });
    const { protocol, host } = window.location;
    await copy(`${protocol}//${host}${url}`);
    setTimeout(() => {
      setLinkCopy({ ...linkCopy, [id]: false });
    }, 3000);
  }
  const { protocol, host } = window.location;

  function filterDrinks() {
    const filterDrink = valor.filter((item) => item.type === 'drink');
    setRenderRecipes(filterDrink);
  }

  function filterMeal() {
    const filter = valor.filter((item) => item.type === 'meal');
    setRenderRecipes(filter);
  }

  return (

    <div>
      <button
        onClick={ () => setRenderRecipes(valor) }
        data-testid="filter-by-all-btn"
      >
        All

      </button>
      <button onClick={ filterMeal } data-testid="filter-by-meal-btn">Meals</button>

      <button onClick={ filterDrinks } data-testid="filter-by-drink-btn">Drinks</button>

      { renderRecipes.map((e, index) => (
        <div key={ index }>
          <Link
            to={ `${protocol}//${host}/${e.type}s/${e.id}` }
          >
            <h1 data-testid={ `${index}-horizontal-name` }>
              {' '}
              {e.name}
            </h1>
          </Link>
          <h1>
            <Link
              to={ `${protocol}//${host}/${e.type}s/${e.id}` }
            >
              <img
                className="favoriteImg"
                data-testid={ `${index}-horizontal-image` }
                src={ e.image }
                alt="foto da receita"
                style={ { width: '100px' } }
              />
            </Link>

          </h1>
          <h3 data-testid={ `${index}-horizontal-top-text` }>
            {e.nationality}
            {' '}
            -
            {' '}
            {e.category}
          </h3>

          <p data-testid={ `${index}-horizontal-done-date` }>
            {e.doneDate}
          </p>
          <h3>
            {' '}
            {e.tags}
          </h3>

          { e.tags.map((tag, i) => (
            <h3
              key={ i }
              data-testid={ `${index}-${tag}-horizontal-tag` }
            >
              {tag}

            </h3>

          ))}
          { e.alcoholicOrNot
           && (
             <h5
               data-testid={ `${index}-horizontal-top-text` }
             >
               {e.alcoholicOrNot}
             </h5>
           )}
          <button
            type="button"
            onClick={
              () => CopyMessage(`/${e.type}s/${e.id}`, `${e.id}`)
}
          >
            {linkCopy[e.id] && <h3>Link copied!</h3>}
            <img
              data-testid={ `${index}-horizontal-share-btn` }
              src={ compartilhar }
              alt="compartilhar"
            />
          </button>

        </div>
      ))}
    </div>
  );
}
export default DoneRecipes;
