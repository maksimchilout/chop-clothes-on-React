import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

export const Header = () => {
  const { getTotalItems } = useCart();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>BrandStore</h1>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">Главная</Link>
          <Link to="/catalog" className="nav-link">Каталог</Link>
          <Link to="/cart" className="nav-link cart-link">
            Корзина
            {getTotalItems() > 0 && (
              <span className="cart-badge">{getTotalItems()}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

