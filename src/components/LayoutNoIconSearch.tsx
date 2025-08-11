import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import HeaderNoIcon from './HeaderNoIcon';

function LayoutNoIconSearch() {
  return (
    <div>
      <HeaderNoIcon />
      <Footer />
      <Outlet />
    </div>
  );
}
export default LayoutNoIconSearch;
