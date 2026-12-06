
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const testProduct = {
  id: 1,
  name: 'Дрель аккумуляторная',
  category: 'Электроинструменты',
  price: 250,
  image: '/images/drill-green.jpg'
}

const mockAddToCart = jest.fn()

jest.mock('../context/CartContext', () => ({
  useCart: () => ({
    addToCart: mockAddToCart
  })
}))

describe('ProductCard', () => {
  beforeEach(() => {
    mockAddToCart.mockClear()
  })

  test('отображает информацию о товаре', () => {
    render(
      <MemoryRouter>
        <ProductCard product={testProduct} />
      </MemoryRouter>
    )

    expect(screen.getByText('Дрель аккумуляторная')).toBeInTheDocument()
    expect(screen.getByText('Электроинструменты')).toBeInTheDocument()
    expect(screen.getByText(/250/)).toBeInTheDocument()
  })

  test('добавляет товар в корзину по нажатию кнопки', () => {
    render(
      <MemoryRouter>
        <ProductCard product={testProduct} />
      </MemoryRouter>
    )

    fireEvent.click(screen.getByRole('button', { name: 'В корзину' }))

    expect(mockAddToCart).toHaveBeenCalledWith(testProduct)
  })
})
