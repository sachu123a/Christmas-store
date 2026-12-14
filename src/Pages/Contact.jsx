import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import Navbar from '../Componenets/Navbar'
import Footer from '../Componenets/Footer'
import Snowfall from '../Componenets/Snowfall'

export default function Contact() {
  return (
    <div className="page-shell"><Navbar />
      <main>
        <section className="contact-hero"><Snowfall /><div className="contact-hero-content"><p className="eyebrow">WE'D LOVE TO HEAR FROM YOU</p><h1 className="luxury-font">Get In Touch</h1><p>Have a question about our Christmas collection? We're always happy to help make your festive season special.</p></div></section>
        <section className="contact-section section-container">
          <div className="contact-grid">
            <div className="contact-information">
              <p className="eyebrow">CONTACT INFORMATION</p><h2 className="luxury-font">Let's Make Christmas Special</h2><p className="contact-intro">Whether you need help finding the perfect gift or have questions about an order, feel free to reach out to us.</p>
              <div className="contact-list">
                <div className="contact-item"><span><Mail /></span><div><h3>Email Us</h3><p>support@christmasstore.com</p></div></div>
                <div className="contact-item"><span><Phone /></span><div><h3>Call Us</h3><p>+91 98765 43210</p></div></div>
                <div className="contact-item"><span><MapPin /></span><div><h3>Our Location</h3><p>Kerala, India</p></div></div>
                <div className="contact-item"><span><Clock /></span><div><h3>Working Hours</h3><p>Monday – Saturday | 9 AM – 6 PM</p></div></div>
              </div>
              <div className="social-area"><h3>Follow Our Journey</h3><div><span>◎</span><span>f</span><span><Mail size={18} /></span></div></div>
            </div>
            <div className="contact-form-card"><p className="eyebrow">SEND A MESSAGE</p><h2 className="luxury-font">We'd Love To Help</h2>
              <form className="contact-form">
                <label>Your Name<input type="text" placeholder="Enter your name" /></label>
                <label>Email Address<input type="email" placeholder="Enter your email" /></label>
                <label>Subject<input type="text" placeholder="What is this regarding?" /></label>
                <label>Your Message<textarea rows="5" placeholder="Write your message here..." /></label>
                <button type="button" className="gold-button contact-submit">Send Message <Send size={16} /></button>
              </form>
            </div>
          </div>
        </section>
        <section className="contact-bottom-banner"><p className="eyebrow">SEASON OF GIVING</p><h2 className="luxury-font">Make Every Gift Meaningful</h2><p>Discover our exclusive Christmas collection and find something beautiful for everyone you love.</p></section>
      </main><Footer />
    </div>
  )
}
