import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, clearOrderStatus } from '../../redux/actions/actions';
import { CartTable } from './CartTable';
import { OrderForm } from './OrderForm';

export function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart);
  const success = useSelector((state) => state.order.success);

  useEffect(() => {
    dispatch(clearOrderStatus());
  }, [dispatch]);

  const total = items.reduce((sum, item) => sum + item.price * item.count, 0);
  const hasItems = items.length > 0;

  const handleRemove = (id, size) => {
    dispatch(removeFromCart(id, size));
  };

  return (
    <>
      <section className="cart">
        <h2 className="text-center">Корзина</h2>

        {!hasItems && !success ? (
          <p className="text-center">В корзине нет товаров.</p>
        ) : null}

        {hasItems ? <CartTable items={items} total={total} onRemove={handleRemove} /> : null}
      </section>

      {success && !hasItems ? (
        <div className="alert alert-success text-center" role="alert">
          Заказ успешно оформлен! Спасибо за покупку.
        </div>
      ) : null}

      {hasItems ? <OrderForm items={items} /> : null}
    </>
  );
}

export default CartPage;
