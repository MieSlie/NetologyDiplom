import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { submitOrder } from '../../redux/thunks';
import Preloader from '../../components/Preloader';
import ErrorMsg from '../../components/ErrorMsg';

export function OrderForm({ items }) {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.order);

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [agreement, setAgreement] = useState(false);

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!agreement || !phone.trim() || !address.trim() || items.length === 0) return;

    dispatch(
      submitOrder({
        owner: { phone: phone.trim(), address: address.trim() },
        items: items.map((item) => ({ id: item.id, price: item.price, count: item.count })),
      })
    );
  };

  const handlePhoneChange = (e) => setPhone(e.target.value);
  const handleAddressChange = (e) => setAddress(e.target.value);
  const handleAgreementChange = (e) => setAgreement(e.target.checked);

  return (
    <section className="order">
      <h2 className="text-center">Оформить заказ</h2>
      <div className="card" style={{ maxWidth: '30rem', margin: '0 auto' }}>
        <form className="card-body" onSubmit={handleSubmitOrder}>
          <div className="form-group">
            <label htmlFor="phone">Телефон</label>
            <input className="form-control" id="phone" placeholder="Ваш телефон"
              value={phone} onChange={handlePhoneChange} />
          </div>
          <div className="form-group">
            <label htmlFor="address">Адрес доставки</label>
            <input className="form-control" id="address" placeholder="Адрес доставки"
              value={address} onChange={handleAddressChange} />
          </div>
          <div className="form-group form-check">
            <input type="checkbox" className="form-check-input" id="agreement"
              checked={agreement} onChange={handleAgreementChange} />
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
  );
}
