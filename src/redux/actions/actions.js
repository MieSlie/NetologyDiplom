import * as types from '../constants';

export const topSalesRequest = () => ({ type: types.TOP_SALES_REQUEST });
export const topSalesSuccess = (data) => ({ type: types.TOP_SALES_SUCCESS, payload: data });
export const topSalesFailure = (error) => ({ type: types.TOP_SALES_FAILURE, payload: error });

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

export const categoriesRequest = () => ({ type: types.CATEGORIES_REQUEST });
export const categoriesSuccess = (data) => ({ type: types.CATEGORIES_SUCCESS, payload: data });
export const categoriesFailure = (error) => ({ type: types.CATEGORIES_FAILURE, payload: error });
export const selectCategory = (categoryId) => ({ type: types.SELECT_CATEGORY, payload: categoryId });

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

export const itemsRequest = () => ({ type: types.ITEMS_REQUEST });
export const itemsSuccess = (data) => ({ type: types.ITEMS_SUCCESS, payload: data });
export const itemsFailure = (error) => ({ type: types.ITEMS_FAILURE, payload: error });

export const moreItemsRequest = () => ({ type: types.MORE_ITEMS_REQUEST });
export const moreItemsSuccess = (data) => ({ type: types.MORE_ITEMS_SUCCESS, payload: data });
export const moreItemsFailure = (error) => ({ type: types.MORE_ITEMS_FAILURE, payload: error });

export const setSearch = (search) => ({ type: types.SET_SEARCH, payload: search });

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

export const itemDetailsRequest = () => ({ type: types.ITEM_DETAILS_REQUEST });
export const itemDetailsSuccess = (data) => ({ type: types.ITEM_DETAILS_SUCCESS, payload: data });
export const itemDetailsFailure = (error) => ({ type: types.ITEM_DETAILS_FAILURE, payload: error });
export const clearItemDetails = () => ({ type: types.CLEAR_ITEM_DETAILS });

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

export const addToCart = (item) => ({ type: types.ADD_TO_CART, payload: item });
export const removeFromCart = (id, size) => ({ type: types.REMOVE_FROM_CART, payload: { id, size } });
export const clearCart = () => ({ type: types.CLEAR_CART });

export const orderRequest = () => ({ type: types.ORDER_REQUEST });
export const orderSuccess = () => ({ type: types.ORDER_SUCCESS });
export const orderFailure = (error) => ({ type: types.ORDER_FAILURE, payload: error });
export const clearOrderStatus = () => ({ type: types.CLEAR_ORDER_STATUS });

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

