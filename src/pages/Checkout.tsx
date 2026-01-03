import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import type { OrderForm } from '../types';
import './Checkout.css';

export const Checkout = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<OrderForm>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU').format(price);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Здесь обычно отправка данных на сервер
    alert('Заказ успешно оформлен! Спасибо за покупку!');
    clearCart();
    navigate('/');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout">
        <div className="container">
          <h1>Оформление заказа</h1>
          <div className="empty-cart">
            <p>Ваша корзина пуста</p>
            <button onClick={() => navigate('/catalog')} className="cta-button">
              Перейти в каталог
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="container">
        <h1>Оформление заказа</h1>
        <div className="checkout-content">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Данные получателя</h2>
            <div className="form-group">
              <label htmlFor="name">ФИО *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Телефон *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <h2>Адрес доставки</h2>
            <div className="form-group">
              <label htmlFor="address">Адрес *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">Город *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="postalCode">Почтовый индекс *</label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <button type="submit" className="submit-button">
              Оформить заказ
            </button>
          </form>
          <div className="checkout-summary">
            <h2>Ваш заказ</h2>
            <div className="order-items">
              {cartItems.map((item) => (
                <div key={item.id} className="order-item">
                  <div className="order-item-info">
                    <span className="order-item-name">
                      {item.brand} {item.name}
                    </span>
                    <span className="order-item-quantity">
                      {item.quantity} шт. × {formatPrice(item.price)} ₽
                    </span>
                  </div>
                  <span className="order-item-total">
                    {formatPrice(item.price * item.quantity)} ₽
                  </span>
                </div>
              ))}
            </div>
            <div className="order-totals">
              <div className="total-row">
                <span>Товаров:</span>
                <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)} шт.</span>
              </div>
              <div className="total-row">
                <span>Доставка:</span>
                <span>Бесплатно</span>
              </div>
              <div className="total-row final">
                <span>Итого:</span>
                <span>{formatPrice(getTotalPrice())} ₽</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

