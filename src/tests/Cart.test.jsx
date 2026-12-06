
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'

import Cart from '../pages/Cart'
import cartReducer from '../redux/cartSlice'

jest.mock('../redux/orderSlice', () => ({
  createOrder: jest.fn(),
  selectOrder: (state) => state.order.order,
  selectOrderStatus: (state) => state.order.status,
  selectOrderError: (state) => state.order.error
}))

function renderCart(initialCart = []) {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      order: (state = {
        order: null,
        status: 'idle',
        error: null
      }) => state
    },
    preloadedState: {
      cart: {
        cart: initialCart
      }
    }
  })

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    </Provider>
  )
}

const testProduct = {
  id: 1,
  name: 'Дрель аккумуляторная',
  category: 'Электроинструменты',
  price: 100,
  image: '/images/drill-green.jpg',
  quantity: 2
}

describe('Cart', () => {
  test('показывает сообщение, если корзина пустая', () => {
    renderCart()

    expect(
      screen.getByText('Ваша корзина пока пуста')
    ).toBeInTheDocument()
  })

  test('отображает товары в корзине', () => {
    renderCart([testProduct])

    expect(
      screen.getByText('Дрель аккумуляторная')
    ).toBeInTheDocument()

    expect(
      screen.getByText(/Количество товаров:/)
    ).toBeInTheDocument()
  })

  test('изменяет количество товара', () => {
    renderCart([testProduct])

    fireEvent.click(screen.getByRole('button', { name: '+' }))

    expect(screen.getByText('3')).toBeInTheDocument()
  })

  test('удаляет товар из корзины', () => {
    renderCart([testProduct])

    fireEvent.click(
      screen.getByRole('button', { name: 'Удалить' })
    )

    expect(
      screen.getByText('Ваша корзина пока пуста')
    ).toBeInTheDocument()
  })
})
