import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTopSales } from '../redux/actions/actions';
import ProductCard from './ProductCard';
import Preloader from './Preloader';
import ErrorMsg from './ErrorMsg';

export default function TopSales() {
  const dispatch = useDispatch();
  const topSalesState = useSelector(s => s.topSales);
  const { loading, data, error } = topSalesState;

  useEffect(() => {
    dispatch(fetchTopSales());
  }, [dispatch]);

  if (loading) {
    return (
      <section className="top-sales">
        <h2 className="text-center">Хиты продаж!</h2>
        <Preloader />
      </section>
    );
  }

  if (error) {
    return (
      <section className="top-sales">
        <h2 className="text-center">Хиты продаж!</h2>
        <ErrorMsg message={error} onRetry={() => dispatch(fetchTopSales())} />
      </section>
    );
  }

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <section className="top-sales">
      <h2 className="text-center">Хиты продаж!</h2>
      <div className="row">
        {data.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
