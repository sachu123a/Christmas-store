import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-mark">✦</Link>
          <h2 className="luxury-font">A little magic<br />for the season.</h2>
          <p>Thoughtful gifts, festive details and beautiful moments made for Christmas.</p>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop all</Link>
          <Link to="/offers">Special offers</Link>
          <Link to="/contact">Contact us</Link>
        </div>
        <div className="footer-column">
          <h3>Get in touch</h3>
          <p><Mail /> support@christmasstore.com</p>
          <p><Phone /> +91 98765 43210</p>
          <p><MapPin /> Kerala, India</p>
        </div>
        <div className="footer-note">
          <span className="eyebrow">THE SEASON OF GIVING</span>
          <p>Make every little moment feel special.</p>
          <Link to="/products" className="footer-shop-link">Discover the collection <ArrowUpRight /></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="section-container footer-bottom-inner">
          <span>© 2026 Christmas Store. All rights reserved.</span>
          <span>Made with festive love ✧</span>
        </div>
      </div>
    </footer>
  )
}
