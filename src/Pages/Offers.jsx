import { Link } from 'react-router-dom'
import { ArrowRight, Gift, Sparkles, Tag } from 'lucide-react'
import Navbar from '../Componenets/Navbar'
import Footer from '../Componenets/Footer'
import Snowfall from '../Componenets/Snowfall'

export default function Offers() {
  return (
    <div className="page-shell"><Navbar />
      <main>
        <section className="offers-hero"><Snowfall /><div className="offers-hero-content"><p className="eyebrow">A LITTLE EXTRA CHRISTMAS MAGIC</p><h1 className="luxury-font">Season of <em>giving.</em></h1><p>Celebrate the season with special finds and thoughtful gifts at lovely prices.</p><Link to="/products" className="gold-button">Shop festive offers <ArrowRight size={16} /></Link></div></section>
        <section className="offers-section section-container">
          <div className="section-heading"><p className="eyebrow">SPECIAL MOMENTS, SPECIAL PRICES</p><h2>Festive offers</h2><p>A little something to make your gifting even sweeter.</p></div>
          <div className="offer-feature-grid">
            <Link to="/products" className="offer-feature"><img src="https://images.unsplash.com/photo-1512909006721-3d6018887383?q=85&w=1000" alt="Christmas gift collection" /><span className="offer-shade" /><div><small>THE GIFTING EDIT</small><h3>Thoughtful gifts<br />for less.</h3><b>EXPLORE THE EDIT ↗</b></div></Link>
            <Link to="/products" className="offer-feature"><img src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=85&w=1000" alt="Christmas home decor" /><span className="offer-shade" /><div><small>THE FESTIVE HOME</small><h3>Bring home<br />the magic.</h3><b>SHOP HOME DECOR ↗</b></div></Link>
          </div>
          <div className="offer-perks-grid"><div><Tag /><h3>Up to 60% off</h3><p>Selected festive favourites.</p></div><div><Gift /><h3>Gift-ready picks</h3><p>Beautiful choices for every person.</p></div><div><Sparkles /><h3>Seasonal specials</h3><p>Little details, lovely prices.</p></div></div>
          <div className="offers-cta"><p className="eyebrow">DON'T MISS THE MAGIC</p><h2 className="luxury-font">Find your festive favourite.</h2><Link to="/products" className="gold-button">Explore all products <ArrowRight size={16} /></Link></div>
        </section>
      </main><Footer />
    </div>
  )
}
