
import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit'
import { fromJS } from 'immutable'

import { ProductService } from '../services/ApiService'

// Создаём объект для работы с товарами
const productService = new ProductService()

// Получение товаров через сервис
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    return await productService.getProducts()
  }
)

const initialState = fromJS({
  products: [],
  status: 'idle',
  error: null
})

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        return state
          .set('status', 'loading')
          .set('error', null)
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        return state
          .set('status', 'success')
          .set('products', fromJS(action.payload))
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        return state
          .set('status', 'error')
          .set('error', action.error.message)
      })
  }
})

const selectProductsList = (state) =>
  state.products.get('products')

export const selectProducts = createSelector(
  [selectProductsList],
  (products) => products.toJS()
)

export const selectProductsStatus = (state) =>
  state.products.get('status')

export const selectProductsError = (state) =>
  state.products.get('error')

export default productsSlice.reducer
