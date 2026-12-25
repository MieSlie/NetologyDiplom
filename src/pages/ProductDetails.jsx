import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchItemDetails, clearItemDetails, addToCart } from '../redux/actions/actions';
import Banner from '../components/Banner';
import Preloader from '../components/Preloader';
import ErrorMsg from '../components/ErrorMsg';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, item, error } = useSelector((state) => state.itemDetails);
  const [selectedSize, setSelectedSize] = useState(null);
  const [count, setCount] = useState(1);

  const cleanId = id ? id.replace('.html', '') : '';

  useEffect(() => {
    if (cleanId) dispatch(fetchItemDetails(cleanId));
    return () => { dispatch(clearItemDetails()); };
  }, [dispatch, cleanId]);

  const handleRetry = () => { if (cleanId) dispatch(fetchItemDetails(cleanId)); };
  const handleSizeSelect = (s) => { if (s.available) setSelectedSize(s.size === selectedSize ? null : s.size); };

  const handleAddToCart = () => {
    if (!item || !selectedSize) return;
    dispatch(addToCart({
      id: item.id,
      title: item.title,
      size: selectedSize,
      price: item.price,
      count: count,
      image: item.images?.[0] || '',
    }));
    navigate('/cart.html');
  };

  if (loading) return <main className="container"><div className="row"><div className="col"><Banner /><div style={{minHeight:'400px'}}><Preloader /></div></div></div></main>;
  if (error) return <main className="container"><div className="row"><div className="col"><Banner /><div style={{minHeight:'400px'}}><ErrorMsg message={error} onRetry={handleRetry} /></div></div></div></main>;
  if (!item) return null;

  const availableSizes = item.sizes ? item.sizes.filter(s => s.available) : [];
  const hasAvailableSizes = availableSizes.length > 0;
  const imageUrl = item.images?.[0] || '';

  return (
    <main className="container">
      <div className="row">
        <div className="col">
          <Banner />
          <section className="catalog-item">
            <h2 className="text-center">{item.title}</h2>
            <div className="row">
              <div className="col-5">
                <img src={imageUrl} className="img-fluid" alt={item.title} />
              </div>
              <div className="col-7">
                <table className="table table-bordered">
                  <tbody>
                    <tr><td>Артикул</td><td>{item.sku}</td></tr>
                    <tr><td>Производитель</td><td>{item.manufacturer}</td></tr>
                    <tr><td>Цвет</td><td>{item.color}</td></tr>
                    <tr><td>Материалы</td><td>{item.material}</td></tr>
                    <tr><td>Сезон</td><td>{item.season}</td></tr>
                    <tr><td>Повод</td><td>{item.reason}</td></tr>
                  </tbody>
                </table>
                {hasAvailableSizes && (
                  <>
                    <div className="text-center">
                      <p>
                        Размеры в наличии:{' '}
                        {item.sizes.map((s, i) => s.available ? (
                          <span key={i} className={`catalog-item-size ${selectedSize === s.size ? 'selected' : ''}`}
                            onClick={() => handleSizeSelect(s)} style={{ cursor: 'pointer' }}>
                            {s.size}
                          </span>
                        ) : null)}
                      </p>
                      <p>
                        Количество: <span className="btn-group btn-group-sm pl-2">
                          <button className="btn btn-secondary" onClick={() => count > 1 && setCount(count - 1)}>-</button>
                          <span className="btn btn-outline-primary">{count}</span>
                          <button className="btn btn-secondary" onClick={() => count < 10 && setCount(count + 1)}>+</button>
                        </span>
                      </p>
                    </div>
                    <button className="btn btn-danger btn-block btn-lg" disabled={!selectedSize} onClick={handleAddToCart}>
                      В корзину
                    </button>
                  </>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

