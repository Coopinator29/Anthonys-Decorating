import Reviews from './components/Reviews'
import Kitchen from './components/Kitchen'
import Rooms from './components/Rooms'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Analytics } from '@vercel/analytics/react'
import { FiLayers, FiGrid, FiFeather } from 'react-icons/fi'

function App() {
  return (
    <div id="top">
      <Analytics />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <section id="services" aria-label="Decorating services">
          <div className="wrap services">
            <article><FiLayers/><h2>Walls &amp; ceilings</h2><p>Refresh a room, change the colour or bring a tired ceiling back to white.</p></article>
            <article><FiGrid/><h2>Doors &amp; woodwork</h2><p>Give doors, frames and skirting boards a fresh coat to match the room.</p></article>
            <article><FiFeather/><h2>Spray painting</h2><p>Commercial spraying and construction spraying are available alongside spray painting for doors and trim.</p></article>
          </div>
        </section>
        <div id="gallery">
          <Kitchen />
          <Gallery />
          <Rooms />
        </div>
        <Reviews />
        <section id="service-area" className="wrap pair">
          <h2>Areas I cover</h2>
          <div>
            <p>I work in and around High Wycombe, Reading and the towns in between.</p>
            <p>In Windsor, Eton or a little further away? <a href="#contact">Send me your postcode</a> and I’ll check whether I can get to you.</p>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
