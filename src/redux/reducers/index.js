import { combineReducers } from 'redux';
import * as types from '../actionTypes';


const topSalesInitialState = {
  loading: false,
  data: [],
  error: null,
};

const topSalesReducer = (state = topSalesInitialState, action) => {
  switch (action.type) {
    case types.TOP_SALES_REQUEST:
      return { ...state, loading: true, error: null };
    case types.TOP_SALES_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case types.TOP_SALES_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

const categoriesInitialState = {
  loading: false,
  data: [],
  selectedCategory: 0,
  error: null,
};

const categoriesReducer = (state = categoriesInitialState, action) => {
  switch (action.type) {
    case types.CATEGORIES_REQUEST:
      return { ...state, loading: true, error: null };
    case types.CATEGORIES_SUCCESS:
      return { ...state, loading: false, data: action.payload };
    case types.CATEGORIES_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case types.SELECT_CATEGORY:
      return { ...state, selectedCategory: action.payload };
    default:
      return state;
  }
};

const catalogInitialState = {
  loading: false,
  loadingMore: false,
  items: [],
  hasMore: true,
  offset: 0,
  search: '',
  error: null,
};

const catalogReducer = (state = catalogInitialState, action) => {
  switch (action.type) {
    case types.ITEMS_REQUEST:
      return { ...state, loading: true, error: null, offset: 0 };
    case types.ITEMS_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload,
        hasMore: action.payload.length >= 6,
        offset: action.payload.length,
      };
    case types.ITEMS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case types.MORE_ITEMS_REQUEST:
      return { ...state, loadingMore: true, error: null };
    case types.MORE_ITEMS_SUCCESS:
      return {
        ...state,
        loadingMore: false,
        items: [...state.items, ...action.payload],
        hasMore: action.payload.length >= 6,
        offset: state.offset + action.payload.length,
      };
    case types.MORE_ITEMS_FAILURE:
      return { ...state, loadingMore: false, error: action.payload };
    case types.SET_SEARCH:
      return { ...state, search: action.payload };
    default:
      return state;
  }
};

const itemDetailsInitialState = {
  loading: false,
  item: null,
  error: null,
};

const itemDetailsReducer = (state = itemDetailsInitialState, action) => {
  switch (action.type) {
    case types.ITEM_DETAILS_REQUEST:
      return { ...state, loading: true, error: null, item: null };
    case types.ITEM_DETAILS_SUCCESS:
      return { ...state, loading: false, item: action.payload };
    case types.ITEM_DETAILS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case types.CLEAR_ITEM_DETAILS:
      return itemDetailsInitialState;
    default:
      return state;
  }
};

const getInitialCart = () => {
  try {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
};

const cartReducer = (state = getInitialCart(), action) => {
  let newState = state;
  switch (action.type) {
    case types.ADD_TO_CART: {
      const newItem = action.payload;
      const index = state.findIndex(
        (o) => o.id === newItem.id && o.size === newItem.size
      );
      if (index !== -1) {
        newState = state.map((item, i) =>
          i === index ? { ...item, count: item.count + newItem.count } : item
        );
      } else {
        newState = [...state, newItem];
      }
      break;
    }
    case types.REMOVE_FROM_CART: {
      const { id, size } = action.payload;
      newState = state.filter((item) => !(item.id === id && item.size === size));
      break;
    }
    case types.CLEAR_CART:
      newState = [];
      break;
    default:
      return state;
  }
  try {
    localStorage.setItem('cart', JSON.stringify(newState));
  } catch (e) {}
  return newState;
};

const orderInitialState = {
  loading: false,
  success: false,
  error: null,
};

const orderReducer = (state = orderInitialState, action) => {
  switch (action.type) {
    case types.ORDER_REQUEST:
      return { ...state, loading: true, success: false, error: null };
    case types.ORDER_SUCCESS:
      return { ...state, loading: false, success: true };
    case types.ORDER_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case types.CLEAR_ORDER_STATUS:
      return orderInitialState;
    default:
      return state;
  }
};

export default combineReducers({
  topSales: topSalesReducer,
  categories: categoriesReducer,
  catalog: catalogReducer,
  itemDetails: itemDetailsReducer,
  cart: cartReducer,
  order: orderReducer,
});
