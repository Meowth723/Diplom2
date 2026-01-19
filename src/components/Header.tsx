import { Link } from 'react-router-dom';
import './Header.scss';

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          <span className="logo-icon">🛍️</span>
          <span className="logo-text">ProductHub</span>
        </Link>
        <nav className="header__nav">
          <Link to="/" className="header__link">Каталог</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
