
import {
  createSlice,
  createSelector,
  createAsyncThunk
} from '@reduxjs/toolkit'

const initialState = {
  cart: []
}

export const addToCartAsync = createAsyncThunk(
  'cart/addToCartAsync',
  async (product) => {
    return product
  }
)

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload
      const found = state.cart.find((item) => item.id === product.id)

      if (found) {
        found.quantity += 1
      } else {
        state.cart.push({ ...product, quantity: 1 })
      }
    },

    removeFromCart(state, action) {
      state.cart = state.cart.filter(
        (item) => item.id !== action.payload
      )
    },

    changeQuantity(state, action) {
      const { id, amount } = action.payload
      const found = state.cart.find((item) => item.id === id)

      if (found) {
        found.quantity += amount
      }

      state.cart = state.cart.filter((item) => item.quantity > 0)
    }
  },

  extraReducers: (builder) => {
    builder.addCase(addToCartAsync.fulfilled, (state, action) => {
      const product = action.payload
      const found = state.cart.find((item) => item.id === product.id)

      if (found) {
        found.quantity += 1
      } else {
        state.cart.push({ ...product, quantity: 1 })
      }
    })
  }
})

export const { addToCart, removeFromCart, changeQuantity } =
  cartSlice.actions

export const selectCart = (state) => state.cart.cart

export const selectTotalCount = createSelector(
  [selectCart],
  (cart) => cart.reduce((sum, item) => sum + item.quantity, 0)
)

export const selectTotalPrice = createSelector(
  [selectCart],
  (cart) =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
)

export default cartSlice.reducer
