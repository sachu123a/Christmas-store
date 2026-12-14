
import { Link } from 'react-router-dom'
import { ArrowRight, Gift, Truck, ShieldCheck, Sparkles } from 'lucide-react'
import Navbar from '../Componenets/Navbar'
import Footer from '../Componenets/Footer'
import Snowfall from '../Componenets/Snowfall'
import ProductCard from '../Componenets/ProductCard'

export default function Home() {
  return (
    <div className="page-shell">
      <Navbar />

      <main>
        <section className="hero-section relative overflow-hidden">

          {/* Only ONE snowfall and Santa animation */}
          <Snowfall />

          <span className="hero-decoration hero-star-one">✧</span>
          <span className="hero-decoration hero-star-two">✦</span>

          <div className="section-container hero-grid">
            <div className="hero-content reveal-up">
              <p className="eyebrow">
                THE MOST WONDERFUL TIME OF THE YEAR
              </p>

              <h1>
                Make this season <span>feel magical.</span>
              </h1>

              <p className="hero-description">
                Thoughtfully chosen gifts and festive treasures to make
                every moment a little more memorable.
              </p>

              <div className="hero-actions">
                <Link to="/products" className="gold-button">
                  Explore collection <ArrowRight size={16} />
                </Link>

                <Link to="/offers" className="outline-button hero-outline">
                  View offers
                </Link>
              </div>

              <div className="hero-stats">
                <div>
                  <strong>100+</strong>
                  <span>Festive finds</span>
                </div>

                <div>
                  <strong>Made</strong>
                  <span>For meaningful moments</span>
                </div>

                <div>
                  <strong>With love</strong>
                  <span>In every detail</span>
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-frame">
                <img
                  className="hero-image"
                  src="https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=85&w=1000"
                  alt="Beautifully decorated Christmas tree"
                />
              </div>

              <div className="hero-floating-card">
                <span>GIFT THE FEELING</span>
                <strong>Joy, wrapped.</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits-section">
          <div className="section-container benefits-grid">

            <div className="benefit-item">
              <Gift />
              <div>
                <h3>Thoughtful Gifts</h3>
                <p>Picked to make them smile.</p>
              </div>
            </div>

            <div className="benefit-item">
              <Truck />
              <div>
                <h3>Careful Delivery</h3>
                <p>Every order handled with care.</p>
              </div>
            </div>

            <div className="benefit-item">
              <ShieldCheck />
              <div>
                <h3>Quality Promise</h3>
                <p>Beautiful details, always.</p>
              </div>
            </div>

          </div>
        </section>

        <section className="home-section">
          <div className="section-container">

            <div className="section-heading">
              <p className="eyebrow">FIND YOUR FESTIVE FAVOURITE</p>
              <h2>Shop by category</h2>
              <p>Little treasures for everyone on your list.</p>
            </div>

            <div className="category-grid">

              <Link to="/products" className="category-card">
                <img
                  src="https://images.unsplash.com/photo-1512909006721-3d6018887383?q=85&w=700"
                  alt="Wrapped Christmas gifts"
                />
                <span className="category-overlay" />
                <div className="category-content">
                  <h3>Gift Boxes</h3>
                  <span>EXPLORE COLLECTION ↗</span>
                </div>
              </Link>

              <Link to="/products" className="category-card">
                <img
                  src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=85&w=700"
                  alt="Festive home decorations"
                />
                <span className="category-overlay" />
                <div className="category-content">
                  <h3>Home Decor</h3>
                  <span>EXPLORE COLLECTION ↗</span>
                </div>
              </Link>

              <Link to="/products" className="category-card">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=85&w=700"
                  alt="Festive fashion gift"
                />
                <span className="category-overlay" />
                <div className="category-content">
                  <h3>Festive Style</h3>
                  <span>EXPLORE COLLECTION ↗</span>
                </div>
              </Link>

              <Link to="/products" className="category-card">
                <img
                  src="https://images.unsplash.com/photo-1558060370-d644479cb6f7?q=85&w=700"
                  alt="Colourful toys"
                />
                <span className="category-overlay" />
                <div className="category-content">
                  <h3>Toys & Joy</h3>
                  <span>EXPLORE COLLECTION ↗</span>
                </div>
              </Link>

            </div>
          </div>
        </section>

        <section className="featured-section">
          <div className="section-container">

            <div className="featured-heading">
              <div>
                <p className="eyebrow">A FEW FESTIVE FAVOURITES</p>
                <h2 className="luxury-font">Made for gifting</h2>
              </div>

              <Link to="/products" className="view-all-link">
                View all products <ArrowRight size={16} />
              </Link>
            </div>

            <div className="featured-grid">

              <ProductCard
                image="https://images.unsplash.com/photo-1512909006721-3d6018887383?q=85&w=700"
                category="GIFT COLLECTION"
                title="Christmas Gift Box"
                price="₹1,499"
                tag="SPECIAL"
              />

              <ProductCard
                image="https://images.unsplash.com/photo-1576021182211-9ea8dced3690?q=85&w=700"
                category="HOME COLLECTION"
                title="Festive Candle"
                price="₹799"
                tag="BESTSELLER"
              />

              <ProductCard
                image="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=85&w=700"
                category="HOLIDAY COLLECTION"
                title="Luxury Gift Set"
                price="₹1,999"
                tag="POPULAR"
              />

              <ProductCard
                image="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=85&w=700"
                category="SPECIAL COLLECTION"
                title="Premium Gift Wrap"
                price="₹599"
                tag="NEW"
              />

            </div>
          </div>
        </section>

        <section className="christmas-banner">
          <span className="banner-decoration">✧</span>
          <Sparkles size={28} />

          <p className="eyebrow">A SEASON FULL OF MAGIC</p>

          <h2>
            Make this Christmas <span>unforgettable.</span>
          </h2>

          <p>Find something beautiful for everyone you love.</p>

          <Link to="/products" className="gold-button">
            Shop the collection <ArrowRight size={16} />
          </Link>
        </section>

      </main>

      <Footer />
    </div>
  )
}
