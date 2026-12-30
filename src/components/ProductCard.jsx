import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ item }) {
  const { id, title, price, images } = item;
  const imageUrl = images && images.length > 0 ? images[0] : '';

  return (
    <div className="col-4 mb-4">
      <div className="card catalog-item-card h-100">
        <img
          src={imageUrl}
          alt={title}
          className="card-img-top img-fluid"
          style={{ height: '220px', objectFit: 'cover' }}
        />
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



