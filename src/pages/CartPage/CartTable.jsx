import React from 'react';
import { Link } from 'react-router-dom';

export function CartTable({ items, total, onRemove }) {
  return (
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
        {items.map((item, index) => (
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
                onClick={() => onRemove(item.id, item.size)}
              >
                Удалить
              </button>
            </td>
          </tr>
        ))}
        <tr>
          <td colSpan="5" className="text-right">Общая стоимость</td>
          <td colSpan="2">{total.toLocaleString()} руб.</td>
        </tr>
      </tbody>
    </table>
  );
}
