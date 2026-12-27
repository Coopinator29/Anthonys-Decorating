import { FiInstagram, FiFacebook } from 'react-icons/fi'

export default function Footer() {
  return <footer>
    <div className="wrap bar">
      <span>© {new Date().getFullYear()} Anthony’s Decorating</span>
      <a href="https://www.instagram.com/anthonysdecorating/"><FiInstagram/>Instagram</a>
      <a href="https://www.facebook.com/AnthonysDecoratingltd"><FiFacebook/>Facebook</a>
    </div>
  </footer>
}
