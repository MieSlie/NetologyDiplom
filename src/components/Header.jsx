import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSearch } from '../redux/actions/actions';

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const cart = useSelector(s => s.cart);
  const totalCartItems = cart.reduce((acc, item) => acc + item.count, 0);

  const handleSearchClick = (e) => {
    e.preventDefault();
    if (!searchOpen) {
      setSearchOpen(true);
    } else {
      if (searchText.trim()) {
        dispatch(setSearch(searchText.trim()));
        navigate(`/catalog.html?q=${encodeURIComponent(searchText.trim())}`);
        setSearchOpen(false);
        setSearchText('');
      } else {
        setSearchOpen(false);
      }
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchText.trim()) {
      dispatch(setSearch(searchText.trim()));
      navigate(`/catalog.html?q=${encodeURIComponent(searchText.trim())}`);
      setSearchOpen(false);
      setSearchText('');
    } else {
      setSearchOpen(false);
    }
  };

  return (
    <header className="container">
      <div className="row">
        <div className="col">
          <nav className="navbar navbar-expand-sm navbar-light bg-light">
            <NavLink className="navbar-brand" to="/">
              <img src="/img/header-logo.png" alt="Bosa Noga" />
            </NavLink>
            <div className="collapse navbar-collapse" id="navbarMain">
              <ul className="navbar-nav mr-auto">
                <li className="nav-item">
                  <NavLink className="nav-link" to="/" end>Главная</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/catalog.html">Каталог</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/about.html">О магазине</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/contacts.html">Контакты</NavLink>
                </li>
              </ul>
              <div>
                <div className="header-controls-pics">
                  <div
                    data-id="search-expander"
                    className="header-controls-pic header-controls-search"
                    onClick={handleSearchClick}
                  ></div>
                  <div
                    className="header-controls-pic header-controls-cart"
                    onClick={(e) => { e.preventDefault(); navigate('/cart.html'); }}
                  >
                    {totalCartItems > 0 && (
                      <div className="header-controls-cart-full">
                        {totalCartItems}
                      </div>
                    )}
                    <div className="header-controls-cart-menu"></div>
                  </div>
                </div>
                <form
                  data-id="search-form"
                  className={`header-controls-search-form form-inline ${searchOpen ? '' : 'invisible'}`}
                  onSubmit={handleSearchSubmit}
                >
                  <input
                    className="form-control"
                    placeholder="Поиск"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    autoFocus={searchOpen}
                  />
                </form>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
