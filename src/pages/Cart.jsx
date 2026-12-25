import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, submitOrder } from '../redux/actions/actions';
import Banner from '../components/Banner';
import Preloader from '../components/Preloader';
import ErrorMsg from '../components/ErrorMsg';

export default function Cart() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart);
  const { loading, success, error } = useSelector((state) => state.order);

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [agreement, setAgreement] = useState(false);

  const totalSum = cartItems.reduce((sum, item) => sum + item.price * item.count, 0);

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!agreement || !phone.trim() || !address.trim() || cartItems.length === 0) return;

    dispatch(
      submitOrder({
        owner: { phone: phone.trim(), address: address.trim() },
        items: cartItems.map((item) => ({ id: item.id, price: item.price, count: item.count })),
      })
    );
  };

  return (
    <main className="container">
      <div className="row">
        <div className="col">
          <Banner />
          <section className="cart">
            <h2 className="text-center">Корзина</h2>
            {cartItems.length === 0 ? (
              <p className="text-center">
                {success ? 'Заказ успешно оформлен!' : 'В корзине нет товаров.'}
              </p>
            ) : (
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Название</th>
                    <th scope="col">Размер</th>
                    <th scope="col">Кол-во</th>
                    <th scope="col">Стоимость</th>
                    <th scope="col">Итого</th>
                    <th scope="col">Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, index) => (
                    <tr key={`${item.id}-${item.size}`}>
                      <td scope="row">{index + 1}</td>
                      <td><Link to={`/catalog/${item.id}.html`}>{item.title}</Link></td>
                      <td>{item.size}</td>
                      <td>{item.count}</td>
                      <td>{item.price.toLocaleString()} руб.</td>
                      <td>{(item.price * item.count).toLocaleString()} руб.</td>
                      <td>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => dispatch(removeFromCart(item.id, item.size))}
                        >
                          Удалить
                        </button>
                      </td>
                    </tr>
                  ))}
                  <tr>
                    <td colSpan="5" className="text-right">Общая стоимость</td>
                    <td colSpan="2">{totalSum.toLocaleString()} руб.</td>
                  </tr>
                </tbody>
              </table>
            )}
          </section>

          {cartItems.length > 0 && (
            <section className="order">
              <h2 className="text-center">Оформить заказ</h2>
              <div className="card" style={{ maxWidth: '30rem', margin: '0 auto' }}>
                <form className="card-body" onSubmit={handleSubmitOrder}>
                  <div className="form-group">
                    <label htmlFor="phone">Телефон</label>
                    <input className="form-control" id="phone" placeholder="Ваш телефон"
                      value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="address">Адрес доставки</label>
                    <input className="form-control" id="address" placeholder="Адрес доставки"
                      value={address} onChange={(e) => setAddress(e.target.value)} />
                  </div>
                  <div className="form-group form-check">
                    <input type="checkbox" className="form-check-input" id="agreement"
                      checked={agreement} onChange={(e) => setAgreement(e.target.checked)} />
                    <label className="form-check-label" htmlFor="agreement">Согласен с правилами доставки</label>
                  </div>
                  {loading ? <Preloader /> : (
                    <button type="submit" className="btn btn-outline-secondary"
                      disabled={!agreement || !phone.trim() || !address.trim()}>
                      Оформить
                    </button>
                  )}
                  {error && <ErrorMsg message={error} />}
                </form>
              </div>
            </section>
          )}

          {success && cartItems.length === 0 && (
            <div className="alert alert-success text-center" role="alert">
              Заказ успешно оформлен! Спасибо за покупку.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

