import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="product-detail">
        <div className="container">
          <p>Товар не найден</p>
          <button onClick={() => navigate('/catalog')}>Вернуться в каталог</button>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price);
  };

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="product-detail">
      <div className="container">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Назад
        </button>
        <div className="product-detail-content">
          <div className="product-image-large">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-details">
            <span className="product-brand">{product.brand}</span>
            <h1>{product.name}</h1>
            <p className="product-category">Категория: {product.category}</p>
            <p className="product-price-large">{formatPrice(product.price)} ₽</p>
            <p className="product-description">{product.description}</p>
            <div className="product-actions">
              <button className="add-to-cart-button" onClick={handleAddToCart}>
                Добавить в корзину
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

