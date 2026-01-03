import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

export const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price);
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <div className="container">
          <h1>Корзина</h1>
          <div className="empty-cart">
            <p>Ваша корзина пуста</p>
            <Link to="/catalog" className="cta-button">
              Перейти в каталог
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h1>Корзина</h1>
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <Link to={`/product/${item.id}`} className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-info">
                  <Link to={`/product/${item.id}`} className="cart-item-name">
                    {item.brand} {item.name}
                  </Link>
                  <p className="cart-item-price">{formatPrice(item.price)} ₽</p>
                </div>
                <div className="cart-item-quantity">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="quantity-button"
                  >
                    −
                  </button>
                  <span className="quantity-value">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="quantity-button"
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  <p>{formatPrice(item.price * item.quantity)} ₽</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="remove-button"
                  aria-label="Удалить товар"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2>Итого</h2>
            <div className="summary-row">
              <span>Товаров:</span>
              <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)} шт.</span>
            </div>
            <div className="summary-row total">
              <span>Сумма:</span>
              <span>{formatPrice(getTotalPrice())} ₽</span>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="checkout-button"
            >
              Оформить заказ
            </button>
            <button onClick={clearCart} className="clear-cart-button">
              Очистить корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

