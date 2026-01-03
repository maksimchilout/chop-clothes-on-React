import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import './Home.css';

export const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Добро пожаловать в BrandStore</h1>
          <p>Эксклюзивные брендовые вещи для стильных людей</p>
          <Link to="/catalog" className="cta-button">
            Перейти в каталог
          </Link>
        </div>
      </section>

      <section className="featured">
        <div className="container">
          <h2>Популярные товары</h2>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="view-all">
            <Link to="/catalog" className="view-all-link">
              Посмотреть все товары →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

