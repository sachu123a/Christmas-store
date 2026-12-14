import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function ProductCard({ image, category, title, price, tag = 'GIFT IDEA' }) {
  return (
    <Link to="/product-details" className="home-product-card">
      <div className="home-product-media">
        <img src={image} alt={title} />
        <span className="product-tag">{tag}</span>
      </div>
      <div className="home-product-info">
        <span className="product-category">{category}</span>
        <h3>{title}</h3>
        <div className="product-card-bottom">
          <strong>{price}</strong>
          <span className="product-arrow"><ArrowUpRight size={17} /></span>
        </div>
      </div>
    </Link>
  )
}
