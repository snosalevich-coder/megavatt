
import { configureStore } from '@reduxjs/toolkit'

import cartReducer from './cartSlice'
import productsReducer from './productsSlice'
import orderReducer from './orderSlice'

const loggerMiddleware = (_store) => (next) => (action) => {
  console.log('Действие Redux:', action.type)

  return next(action)
}

const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    order: orderReducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredPaths: ['products']
      }
    }).concat(loggerMiddleware),

  devTools: true
})

export default store
