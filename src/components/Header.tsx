import { FiPhone } from 'react-icons/fi'
import { phone, call } from '../contact'

export default function Header() {
  return <header>
    <div className="wrap bar">
      <a className="brand" href="#top"><img src="/anthonys.png" alt="Anthonys Decorating" width="735" height="251"/></a>
      <nav aria-label="Main">
        <a href="#services">Services</a>
        <a href="#gallery">Gallery</a>
        <a href="#reviews">Reviews</a>
        <a href="#service-area">Areas covered</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="button" href={call} aria-label={`Call Anthony on ${phone}`}>
        <FiPhone/><span className="desktop">{phone}</span><span className="mobile">Call</span>
      </a>
    </div>
  </header>
}
