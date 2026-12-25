import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ item }) {
  const { id, title, price, images } = item;
  const imageUrl = images && images.length > 0 ? images[0] : '';

  return (
    <div className="col-4 mb-4">
      <div className="card catalog-item-card h-100">
        <div style={{ height: '220px', padding: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <img
            src={imageUrl}
            alt={title}
            style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
          />
        </div>
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <p className="card-text">{title}</p>
            <p className="card-text">{price.toLocaleString()} руб.</p>
          </div>
          <Link to={`/catalog/${id}.html`} className="btn btn-outline-primary">
            Заказать
          </Link>
        </div>
      </div>
    </div>
  );
}


