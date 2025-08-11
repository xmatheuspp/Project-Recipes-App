import { Outlet, useLocation } from 'react-router-dom';
import Header from '../Header/Header';
import styles from './Layout.module.css';

function Layout() {
  const { pathname } = useLocation();
  return (
    <div
      className={ pathname.includes('meals')
        ? `${styles.layoutTest} ${styles.bodyLayout}`
        : `${styles.layoutTest} ${styles.bodyLayoutDrinks}` }
    >
      <Header />
      <Outlet />
    </div>
  );
}
export default Layout;
