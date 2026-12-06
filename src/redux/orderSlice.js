
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Отправка заказа на сервер
export const createOrder = createAsyncThunk(
  'order/createOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

      const response = await fetch(`${apiUrl}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      })

      const data = await response.json()

      if (!response.ok) {
        return rejectWithValue(data.message || 'Ошибка оформления заказа')
      }

      return data
    } catch {
      return rejectWithValue('Не удалось связаться с сервером')
    }
  }
)

const orderSlice = createSlice({
  name: 'order',

  initialState: {
    order: null,
    status: 'idle',
    error: null
  },

  reducers: {
    clearOrder(state) {
      state.order = null
      state.status = 'idle'
      state.error = null
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })

      .addCase(createOrder.fulfilled, (state, action) => {
        state.status = 'success'
        state.order = action.payload
      })

      .addCase(createOrder.rejected, (state, action) => {
        state.status = 'error'
        state.error = action.payload || action.error.message
      })
  }
})

export const { clearOrder } = orderSlice.actions

export const selectOrder = (state) => state.order.order
export const selectOrderStatus = (state) => state.order.status
export const selectOrderError = (state) => state.order.error

export default orderSlice.reducer
