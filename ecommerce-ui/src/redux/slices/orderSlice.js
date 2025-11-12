import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import orderService from '../../services/orderService';

export const fetchOrders = createAsyncThunk('orders/fetchAll', async () => {
  return await orderService.getAllOrders();
});

export const createOrderAsync = createAsyncThunk('orders/create', async (orderInput) => {
  return await orderService.createOrder(orderInput);
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    loading: false,
  },
  reducers: {
    setOrders(state, action) {
      state.orders = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.orders = action.payload;
      })
      .addCase(createOrderAsync.fulfilled, (state, action) => {
        state.orders.unshift(action.payload);
      });
  },
});

export const { setOrders } = orderSlice.actions;
export default orderSlice.reducer;
