
import { useDispatch, useSelector } from 'react-redux'

import {
  addToCartAsync,
  removeFromCart,
  changeQuantity,
  selectCart,
  selectTotalCount,
  selectTotalPrice
} from '../redux/cartSlice'

function useCart() {
  const dispatch = useDispatch()

  const cart = useSelector(selectCart)
  const totalCount = useSelector(selectTotalCount)
  const totalPrice = useSelector(selectTotalPrice)

  return {
    cart,
    addToCart: (product) => dispatch(addToCartAsync(product)),
    removeFromCart: (id) => dispatch(removeFromCart(id)),
    changeQuantity: (id, amount) =>
      dispatch(changeQuantity({ id, amount })),
    totalCount,
    totalPrice
  }
}

export default useCart
