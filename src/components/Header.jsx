
import { Link, NavLink } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import  useCart  from '../context/useCart'

function Header() {
  const { totalCount } = useCart()

  return (
    <header className="header">
      <Link to="/" className="logo">
        <span>⚡</span> МегаВатт
      </Link>

      <nav className="menu">
        <NavLink to="/">Главная</NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/about">О нас</NavLink>
        <NavLink to="/contacts">Контакты</NavLink>
      </nav>

      <Link to="/cart" className="header-cart">
        <FaShoppingCart />
        Корзина
        <span>{totalCount}</span>
      </Link>
    </header>
  )
}

export default Header
