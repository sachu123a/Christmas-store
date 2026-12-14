import { Link, NavLink } from 'react-router-dom'
import { Search, ShoppingBag, UserRound, Heart } from 'lucide-react'

export default function Navbar() {
  return (
    <>
      <div className="announcement-bar">✧ CHRISTMAS SPECIAL — DISCOVER THE MAGIC OF GIVING ✧</div>
      <header className="site-navbar">
        <div className="section-container navbar-inner">
          <Link to="/" className="navbar-logo" aria-label="Home">✦</Link>
          <nav className="navbar-links" aria-label="Main navigation">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/products">Shop</NavLink>
            <NavLink to="/offers">Offers</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>
          <div className="navbar-icons" aria-label="Store shortcuts">
            <span aria-label="Search"><Search /></span>
            <span aria-label="Account"><UserRound /></span>
            <span aria-label="Wishlist"><Heart /></span>
            <span aria-label="Shopping bag"><ShoppingBag /></span>
          </div>
        </div>
      </header>
    </>
  )
}
