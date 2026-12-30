import * as types from '../actionTypes';

export const topSalesRequest = () => ({ type: types.TOP_SALES_REQUEST });
export const topSalesSuccess = (data) => ({ type: types.TOP_SALES_SUCCESS, payload: data });
export const topSalesFailure = (error) => ({ type: types.TOP_SALES_FAILURE, payload: error });

export const categoriesRequest = () => ({ type: types.CATEGORIES_REQUEST });
export const categoriesSuccess = (data) => ({ type: types.CATEGORIES_SUCCESS, payload: data });
export const categoriesFailure = (error) => ({ type: types.CATEGORIES_FAILURE, payload: error });
export const selectCategory = (categoryId) => ({ type: types.SELECT_CATEGORY, payload: categoryId });

export const itemsRequest = () => ({ type: types.ITEMS_REQUEST });
export const itemsSuccess = (data) => ({ type: types.ITEMS_SUCCESS, payload: data });
export const itemsFailure = (error) => ({ type: types.ITEMS_FAILURE, payload: error });

export const moreItemsRequest = () => ({ type: types.MORE_ITEMS_REQUEST });
export const moreItemsSuccess = (data) => ({ type: types.MORE_ITEMS_SUCCESS, payload: data });
export const moreItemsFailure = (error) => ({ type: types.MORE_ITEMS_FAILURE, payload: error });

export const setSearch = (search) => ({ type: types.SET_SEARCH, payload: search });

export const itemDetailsRequest = () => ({ type: types.ITEM_DETAILS_REQUEST });
export const itemDetailsSuccess = (data) => ({ type: types.ITEM_DETAILS_SUCCESS, payload: data });
export const itemDetailsFailure = (error) => ({ type: types.ITEM_DETAILS_FAILURE, payload: error });
export const clearItemDetails = () => ({ type: types.CLEAR_ITEM_DETAILS });

export const addToCart = (item) => ({ type: types.ADD_TO_CART, payload: item });
export const removeFromCart = (id, size) => ({ type: types.REMOVE_FROM_CART, payload: { id, size } });
export const clearCart = () => ({ type: types.CLEAR_CART });

export const orderRequest = () => ({ type: types.ORDER_REQUEST });
export const orderSuccess = () => ({ type: types.ORDER_SUCCESS });
export const orderFailure = (error) => ({ type: types.ORDER_FAILURE, payload: error });
export const clearOrderStatus = () => ({ type: types.CLEAR_ORDER_STATUS });

