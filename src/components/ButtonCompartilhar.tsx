import clipboardCopy from 'clipboard-copy';
import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import compartilhar from '../images/shareIcon.svg';
import styles from './ButtonsStyle.module.css';

function ButtonCompartilhar() {
  const [linkCopy, setLinkCopy] = useState(false);
  const { pathname } = useLocation();
  const copy = clipboardCopy;

  function CopyMessage() {
    setLinkCopy(true);
    copy(`http://localhost:3000${pathname}`);
  }

  return (
    <div>

      <button
        className={ styles.buttonCopy }
        data-testid="share-btn"
        onClick={ () => CopyMessage() }
      >
        {linkCopy && <h1>Link copied!</h1> }
        <img src={ compartilhar } alt="compartilhar" />
      </button>
    </div>
  );
}
export default ButtonCompartilhar;
