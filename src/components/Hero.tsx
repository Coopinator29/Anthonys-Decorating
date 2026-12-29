import { FiArrowDownRight, FiMapPin, FiPhone } from 'react-icons/fi'
import { call, phone } from '../contact'

export default function Hero() {
  return <section className="hero wrap">
    <div>
      <p className="label"><FiMapPin/> Windsor - Oxford - Stokenchurch</p>
      <h1>Local, Reliable Painting &amp; Decorating Services</h1>
      <p className="intro">Hi, I’m Anthony, an independent painter and decorator. I paint walls, ceilings and woodwork, from a single door to a whole room.</p>
      <div className="actions">
        <a className="button" href="#contact">Get a quote <FiArrowDownRight/></a>
        <a className="phone" href={call}><FiPhone/>{phone}</a>
      </div>
    </div>
    <img className="portrait" src="/thumbnails/spray-painting.jpg" alt="Spray painting a white interior door with the handle masked and the floor covered" width="574" height="1022"/>
  </section>
}
