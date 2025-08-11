import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import imagemChef from '../../images/chef.png';
import styles from './Login.module.css';

function Login() {
  const [dataForm, setDataForm] = useState({
    email: '',
    password: '',
  });

  const navigate = useNavigate();
  const { email, password } = dataForm;

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setDataForm({ ...dataForm, [name]: value });
  }

  function validateForm() {
    const regex = /\S+@\S+\.\S+/;
    return (regex.test(email) && password.length > 6);
  }

  function handleSubmit(userEmail: string) {
    localStorage.setItem('user', JSON.stringify({ email: userEmail }));
    navigate('/meals');
  }

  return (
    <div className={ styles.LoginContainer }>
      <div className={ styles.backgroundLogin }>
        <form className={ styles.loginForm }>

          <img className={ styles.img } src={ imagemChef } alt="imagem da logo" />

          <label htmlFor="email" className={ styles.labelLogin }>Email</label>
          <input
            className={ styles.input }
            id="email"
            type="text"
            name="email"
            data-testid="email-input"
            value={ email }
            onChange={ handleChange }
            placeholder="Email"
          />
          <label htmlFor="password" className={ styles.labelLogin }>Senha</label>
          <input
            className={ styles.input }
            id="password"
            type="password"
            name="password"
            data-testid="password-input"
            value={ password }
            onChange={ handleChange }
            placeholder="senha"
          />
          <button
            className={ styles.input }
            type="button"
            onClick={ () => handleSubmit(email) }
            data-testid="login-submit-btn"
            disabled={ !validateForm() }
          >
            Enter

          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
