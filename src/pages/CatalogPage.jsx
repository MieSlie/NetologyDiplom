import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSearch } from '../redux/actions/actions';
import Banner from '../components/Banner';
import Catalog from '../components/Catalog';

export default function CatalogPage() {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const q = searchParams.get('q') || '';

  useEffect(() => {
    if (q) {
      dispatch(setSearch(q));
    }
  }, [dispatch, q]);

  return (
    <main className="container">
      <div className="row">
        <div className="col">
          <Banner />
          <Catalog showSearchForm={true} />
        </div>
      </div>
    </main>
  );
}

