import { Link } from 'react-router-dom'
import { ArrowRight, SlidersHorizontal } from 'lucide-react'
import Navbar from '../Componenets/Navbar'
import Footer from '../Componenets/Footer'

export default function Products() {
  return (
    <div className="page-shell"><Navbar />
      <main>
        <section className="page-hero"><p className="eyebrow">THOUGHTFUL FINDS FOR EVERYONE</p><h1 className="luxury-font">The Christmas Collection</h1><p>Discover festive favourites, thoughtful gifts and little details that make the season shine.</p></section>
        <section className="catalog-section section-container">
          <div className="catalog-toolbar"><div><span className="eyebrow">CURATED WITH CARE</span><p>Our festive favourites</p></div><div className="catalog-filter"><SlidersHorizontal size={16} /> All collections</div></div>
          <div className="catalog-grid">
            <Link to="/product-details" className="catalog-card"><div className="catalog-image"><img src="https://images.unsplash.com/photo-1512909006721-3d6018887383?q=85&w=700" alt="Christmas Gift Box" /><span>BESTSELLER</span></div><div className="catalog-info"><small>GIFT COLLECTION</small><h3>Christmas Gift Box</h3><strong>₹1,499</strong></div></Link>
            <Link to="/product-details" className="catalog-card"><div className="catalog-image"><img src="https://images.unsplash.com/photo-1576021182211-9ea8dced3690?q=85&w=700" alt="Festive Candle" /><span>POPULAR</span></div><div className="catalog-info"><small>HOME COLLECTION</small><h3>Festive Candle</h3><strong>₹799</strong></div></Link>
            <Link to="/product-details" className="catalog-card"><div className="catalog-image"><img src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=85&w=700" alt="Luxury Gift Set" /><span>LIMITED</span></div><div className="catalog-info"><small>HOLIDAY COLLECTION</small><h3>Luxury Gift Set</h3><strong>₹1,999</strong></div></Link>
            <Link to="/product-details" className="catalog-card"><div className="catalog-image"><img src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=85&w=700" alt="Premium Gift Wrap" /><span>NEW</span></div><div className="catalog-info"><small>SPECIAL COLLECTION</small><h3>Premium Gift Wrap</h3><strong>₹599</strong></div></Link>
            <Link to="/product-details" className="catalog-card"><div className="catalog-image"><img src="https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=85&w=700" alt="Christmas Decor" /><span>FESTIVE PICK</span></div><div className="catalog-info"><small>DECOR COLLECTION</small><h3>Christmas Decor</h3><strong>₹1,299</strong></div></Link>
            <Link to="/product-details" className="catalog-card"><div className="catalog-image"><img src="https://images.unsplash.com/photo-1545048702-79362596cdc9?q=85&w=700" alt="Festive Decorations" /><span>POPULAR</span></div><div className="catalog-info"><small>HOME COLLECTION</small><h3>Festive Decorations</h3><strong>₹899</strong></div></Link>
            <Link to="/product-details" className="catalog-card"><div className="catalog-image"><img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=85&w=700" alt="Holiday Style" /><span>NEW</span></div><div className="catalog-info"><small>STYLE COLLECTION</small><h3>Holiday Style</h3><strong>₹2,499</strong></div></Link>
            <Link to="/product-details" className="catalog-card"><div className="catalog-image"><img src="https://images.unsplash.com/photo-1558060370-d644479cb6f7?q=85&w=700" alt="Christmas Toys" /><span>GIFT IDEA</span></div><div className="catalog-info"><small>TOYS COLLECTION</small><h3>Christmas Toys</h3><strong>₹999</strong></div></Link>
          </div>
          <div className="catalog-bottom"><span>Showing 8 festive favourites</span><Link to="/offers">Explore current offers <ArrowRight size={15} /></Link></div>
        </section>
      </main><Footer />
    </div>
  )
}
