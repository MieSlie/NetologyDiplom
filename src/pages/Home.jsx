import React from 'react';
import TopSales from '../components/TopSales';
import Catalog from '../components/Catalog';

export default function Home() {
  return (
    <>
      <TopSales />
      <Catalog showSearchForm={false} />
    </>
  );
}


