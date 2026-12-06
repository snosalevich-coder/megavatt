
import { FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../context/useCart'

function CartIcon() {
  const { totalCount } = useCart()

  return (
    <span className="cart-icon">
      <FaShoppingCart />
      {totalCount > 0 && (
        <span className="cart-count">
          {totalCount}
        </span>
      )}
    </span>
  )
}

export default CartIcon
