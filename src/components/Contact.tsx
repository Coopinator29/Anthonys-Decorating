import { FiMail, FiPhone } from 'react-icons/fi'
import { phone, call, email, quote } from '../contact'

export default function Contact() {
  return <section id="contact">
    <div className="wrap pair">
      <div>
        <h2>Ask Anthony for a quote</h2>
        <p>Call me or send an email with your postcode, what you’d like painted and when you’d like the work done. A couple of photos can help me see what’s involved.</p>
      </div>
      <div className="details">
        <a className="button" href={call}><FiPhone/>Call {phone}</a>
        <a className="button outline" href={quote}><FiMail/>Email Anthony</a>
        <a className="email" href={`mailto:${email}`}>{email}</a>
      </div>
    </div>
  </section>
}
