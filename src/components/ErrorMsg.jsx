import React from 'react';

export default function ErrorMsg({ onRetry }) {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center my-4 text-center" style={{ minHeight: '150px', width: '100%' }}>
      <p className="mb-2 text-muted">Не удалось загрузить данные</p>
      {onRetry && (
        <button className="btn btn-outline-secondary btn-sm" onClick={onRetry}>
          Повторить запрос
        </button>
      )}
    </div>
  );
}



