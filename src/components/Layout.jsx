import React, { useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSearch } from '../redux/actions/actions';
import Header from './Header';
import Footer from './Footer';
import Banner from './Banner';

function SearchSync() {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const q = searchParams.get('q') || '';

  useEffect(() => {
    dispatch(setSearch(q));
  }, [dispatch, q]);

  return null;
}

export default function Layout() {
  return (
    <>
      <SearchSync />
      <Header />
      <main className="container">
        <div className="row">
          <div className="col">
            <Banner />
            <Outlet />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
