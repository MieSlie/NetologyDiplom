import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCategory,
  setSearch,
} from '../redux/actions/actions';
import {
  fetchCategories,
  fetchItems,
} from '../redux/thunks';
import ProductCard from './ProductCard';
import Preloader from './Preloader';
import ErrorMsg from './ErrorMsg';

export default function Catalog({ showSearchForm = false }) {
  const dispatch = useDispatch();
  const { data: categories, selectedCategory, loading: catLoading, error: catError } = useSelector(
    (state) => state.categories
  );
  const { loading, loadingMore, items, hasMore, offset, search, error } = useSelector(
    (state) => state.catalog
  );

  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchItems(selectedCategory, search, 0, false));
  }, [dispatch, selectedCategory, search]);

  const handleCategoryChange = (e, id) => {
    e.preventDefault();
    dispatch(selectCategory(id));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    dispatch(setSearch(searchInput));
  };

  const handleLoadMore = () => {
    dispatch(fetchItems(selectedCategory, search, offset, true));
  };

  const handleRetryCategories = () => {
    dispatch(fetchCategories());
  };

  const handleRetryItems = () => {
    dispatch(fetchItems(selectedCategory, search, 0, false));
  };

  const handleSearchInputChange = (e) => {
    setSearchInput(e.target.value);
  };

  if (catLoading) {
    return (
      <section className="catalog">
        <h2 className="text-center">Каталог</h2>
        {showSearchForm && (
          <form className="catalog-search-form form-inline" onSubmit={handleSearchSubmit}>
            <input
              className="form-control"
              placeholder="Поиск"
              value={searchInput}
              onChange={handleSearchInputChange}
            />
          </form>
        )}
        <Preloader />
      </section>
    );
  }

  if (catError) {
    return (
      <section className="catalog">
        <h2 className="text-center">Каталог</h2>
        {showSearchForm && (
          <form className="catalog-search-form form-inline" onSubmit={handleSearchSubmit}>
            <input
              className="form-control"
              placeholder="Поиск"
              value={searchInput}
              onChange={handleSearchInputChange}
            />
          </form>
        )}
        <ErrorMsg message={catError} onRetry={handleRetryCategories} />
      </section>
    );
  }

  return (
    <section className="catalog">
      <h2 className="text-center">Каталог</h2>

      {showSearchForm && (
        <form className="catalog-search-form form-inline" onSubmit={handleSearchSubmit}>
          <input
            className="form-control"
            placeholder="Поиск"
            value={searchInput}
            onChange={handleSearchInputChange}
          />
        </form>
      )}

      <ul className="catalog-categories nav justify-content-center">
        <li className="nav-item">
          <a
            className={`nav-link ${selectedCategory === 0 ? 'active' : ''}`}
            href="#"
            onClick={(e) => handleCategoryChange(e, 0)}
          >
            Все
          </a>
        </li>
        {categories.map((cat) => (
          <li className="nav-item" key={cat.id}>
            <a
              className={`nav-link ${selectedCategory === cat.id ? 'active' : ''}`}
              href="#"
              onClick={(e) => handleCategoryChange(e, cat.id)}
            >
              {cat.title}
            </a>
          </li>
        ))}
      </ul>

      {loading && <Preloader />}

      {!loading && error && (
        <ErrorMsg message={error} onRetry={handleRetryItems} />
      )}

      {!loading && !error && items.length === 0 && (
        <p className="text-center">Товары не найдены.</p>
      )}

      {!loading && !error && items.length > 0 && (
        <>
          <div className="row">
            {items.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>

          {hasMore && (
            <div className="text-center">
              {loadingMore ? (
                <Preloader />
              ) : (
                <button
                  className="btn btn-outline-primary"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                >
                  Загрузить ещё
                </button>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}


