import React from 'react';

export default function Preloader() {
  return (
    <div className="d-flex justify-content-center align-items-center my-4" style={{ minHeight: '150px', width: '100%' }}>
      <div className="preloader">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  );
}

