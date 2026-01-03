import { useState } from 'react';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import type { Product } from '../types';
import './Catalog.css';

export const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const categories = ['Все', ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts: Product[] =
    selectedCategory === 'Все'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="catalog">
      <div className="catalog-container">
        <h1>Каталог товаров</h1>
        <div className="catalog-content">
          <aside className="filters">
            <h3>Категории</h3>
            <ul className="category-list">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    className={`category-button ${
                      selectedCategory === category ? 'active' : ''
                    }`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </aside>
          <main className="products-section">
            <p className="products-count">
              Найдено товаров: {filteredProducts.length}
            </p>
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

