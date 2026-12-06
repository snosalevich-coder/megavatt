
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import  useCart  from '../context/useCart'
import usePageMeta from '../hooks/usePageMeta'

import {
  createOrder,
  selectOrder,
  selectOrderStatus,
  selectOrderError
} from '../redux/orderSlice'

import { removeFromCart } from '../redux/cartSlice'

function Cart() {
  usePageMeta(
    'Корзина | МегаВатт',
    'Корзина интернет-магазина МегаВатт. Проверьте выбранные инструменты, измените количество товаров и оформите заказ.',
    'корзина МегаВатт, заказ инструментов, покупка инструментов'
  )

  const dispatch = useDispatch()

  const {
    cart,
    removeFromCart: removeItem,
    changeQuantity,
    totalPrice
  } = useCart()

  const order = useSelector(selectOrder)
  const orderStatus = useSelector(selectOrderStatus)
  const orderError = useSelector(selectOrderError)

  const handleOrder = async () => {
    try {
      await dispatch(
        createOrder({
          items: cart,
          totalPrice: totalPrice
        })
      ).unwrap()

      cart.forEach((item) => {
        dispatch(removeFromCart(item.id))
      })
    } catch (error) {
      console.log('Ошибка оформления заказа:', error)
    }
  }

  return (
    <main className="page-container">
      <div className="page-title">
        <span className="small-label">ВАШИ ПОКУПКИ</span>
        <h1>Корзина</h1>
      </div>

      {orderStatus === 'success' && order && (
        <div className="empty-cart">
          <h2>Заказ успешно оформлен!</h2>
          <p>Номер заказа: {order.id}</p>
          <p>Дата оформления: {order.date}</p>
          <p>
            Сумма заказа: {order.totalPrice.toLocaleString('ru-BY')} BYN
          </p>
          <Link to="/catalog" className="main-button">
            Продолжить покупки
          </Link>
        </div>
      )}

      {cart.length === 0 && orderStatus !== 'success' && (
        <div className="empty-cart">
          <div>🛒</div>
          <h2>Ваша корзина пока пуста</h2>
          <p>Добавьте товары из каталога, чтобы оформить заказ.</p>
          <Link to="/catalog" className="main-button">
            Перейти в каталог
          </Link>
        </div>
      )}

      {cart.length > 0 && (
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>{item.price.toLocaleString('ru-BY')} BYN за штуку</p>

                  <div className="quantity">
                    <button onClick={() => changeQuantity(item.id, -1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-total">
                  <strong>
                    {(item.price * item.quantity).toLocaleString('ru-BY')} BYN
                  </strong>

                  <button
                    className="remove-button"
                    onClick={() => removeItem(item.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Ваш заказ</h2>

            <p>
              Количество товаров:{' '}
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </p>

            <div className="cart-total">
              <span>Итого:</span>
              <strong>
                {totalPrice.toLocaleString('ru-BY')} BYN
              </strong>
            </div>

            {orderStatus === 'error' && (
              <p>{orderError || 'Не удалось оформить заказ'}</p>
            )}

            <button
              className="main-button"
              onClick={handleOrder}
              disabled={orderStatus === 'loading'}
            >
              {orderStatus === 'loading'
                ? 'Оформление заказа...'
                : 'Оформить заказ'}
            </button>
          </aside>
        </div>
      )}
    </main>
  )
}

export default Cart
