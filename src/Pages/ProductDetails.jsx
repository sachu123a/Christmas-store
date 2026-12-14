import { Link } from 'react-router-dom'
import { ArrowLeft, Heart, Star, Truck, ShieldCheck, Gift } from 'lucide-react'
import Navbar from '../Componenets/Navbar'
import Footer from '../Componenets/Footer'

export default function ProductDetails() {
  return (
    <div className="page-shell"><Navbar />
      <main className="detail-section section-container">
        <Link to="/products" className="back-link"><ArrowLeft size={16} /> Back to collection</Link>
        <div className="detail-grid">
          <div className="detail-image-wrap"><img src="https://images.unsplash.com/photo-1512909006721-3d6018887383?q=90&w=1200" alt="Christmas Gift Box" /><span className="detail-image-label">A THOUGHTFUL CHRISTMAS GIFT</span></div>
          <div className="detail-content">
            <p className="eyebrow">GIFT COLLECTION</p>
            <h1 className="luxury-font">Christmas Gift Box</h1>
            <div className="detail-rating"><span><Star /><Star /><Star /><Star /><Star /></span><small>Beautifully selected for the season</small></div>
            <div className="detail-price">₹1,499 <del>₹1,899</del><span>21% OFF</span></div>
            <p className="detail-description">A thoughtfully put-together festive gift box, made to bring a little extra joy to the people who matter most. Beautiful details make every unboxing feel special.</p>
            <div className="detail-divider" />
            <div className="detail-perks"><div><Gift /><span>Thoughtfully curated</span></div><div><Truck /><span>Careful delivery</span></div><div><ShieldCheck /><span>Quality checked</span></div></div>
            <div className="detail-actions"><span className="gold-button detail-static-button">Add to bag</span><span className="wishlist-static"><Heart size={18} /> Save for later</span></div>
            <p className="detail-note">A lovely choice for birthdays, celebrations and Christmas gifting.</p>
          </div>
        </div>
      </main><Footer />
    </div>
  )
}
