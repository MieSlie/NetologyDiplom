import {
  topSalesRequest,
  topSalesSuccess,
  topSalesFailure,
  categoriesRequest,
  categoriesSuccess,
  categoriesFailure,
  itemsRequest,
  itemsSuccess,
  itemsFailure,
  moreItemsRequest,
  moreItemsSuccess,
  moreItemsFailure,
  itemDetailsRequest,
  itemDetailsSuccess,
  itemDetailsFailure,
  clearCart,
  orderRequest,
  orderSuccess,
  orderFailure,
} from './actions/actions';

export const fetchTopSales = () => async (dispatch) => {
  dispatch(topSalesRequest());
  try {
    const r = await fetch('/api/top-sales');
    if (!r.ok) throw new Error('Failed');
    const json = await r.json();
    dispatch(topSalesSuccess(json));
  } catch (err) {
    dispatch(topSalesFailure(err.message));
  }
};

export const fetchCategories = () => async (dispatch) => {
  dispatch(categoriesRequest());
  try {
    const r = await fetch('/api/categories');
    if (!r.ok) throw new Error('Failed');
    const json = await r.json();
    dispatch(categoriesSuccess(json));
  } catch (err) {
    dispatch(categoriesFailure(err.message));
  }
};

export const fetchItems = (categoryId = 0, search = '', offset = 0, append = false) => async (dispatch) => {
  if (append) {
    dispatch(moreItemsRequest());
  } else {
    dispatch(itemsRequest());
  }

  try {
    let url = `/api/items?`;
    const p = [];
    if (categoryId !== 0) p.push(`categoryId=${categoryId}`);
    if (search.trim()) p.push(`q=${encodeURIComponent(search.trim())}`);
    if (offset > 0) p.push(`offset=${offset}`);
    url += p.join('&');

    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed');
    const data = await res.json();

    if (append) {
      dispatch(moreItemsSuccess(data));
    } else {
      dispatch(itemsSuccess(data));
    }
  } catch (err) {
    if (append) {
      dispatch(moreItemsFailure(err.message));
    } else {
      dispatch(itemsFailure(err.message));
    }
  }
};

export const fetchItemDetails = (id) => async (dispatch) => {
  dispatch(itemDetailsRequest());
  try {
    const res = await fetch(`/api/items/${id}`);
    if (!res.ok) {
      if (res.status === 404) throw new Error('Not found');
      throw new Error('Failed');
    }
    const data = await res.json();
    dispatch(itemDetailsSuccess(data));
  } catch (err) {
    dispatch(itemDetailsFailure(err.message));
  }
};

export const submitOrder = (orderData) => async (dispatch) => {
  dispatch(orderRequest());
  try {
    const res = await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });
    if (!res.ok) throw new Error('Failed');
    dispatch(orderSuccess());
    dispatch(clearCart());
  } catch (err) {
    dispatch(orderFailure(err.message));
  }
};
