import { FiArrowUpRight } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import './reviews.css'

const profile = 'https://www.trustatrader.com/traders/anthonys-decorating-services-painters-and-decorators-aylesbury-vale'
// Selected excerpts, checked against the public profile on 29 December 2026.
const reviews = [
  { name: 'Jo Phillips', date: '2025-09-01', work: 'Three rooms, hall, stairs and landing',
    quote: 'He is really thorough and clearly takes pride in his work.' },
  { name: 'Marike', date: '2025-01-10', work: 'Walls, ceilings and woodwork',
    quote: 'always on time and to schedule' },
  { name: 'Amy', date: '2024-10-18', work: 'Quality of finish',
    quote: 'professional, polite and tidy from start to finish' },
]
const dateFormat = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function Reviews() {
  return <section id="reviews" aria-labelledby="reviews-title">
    <div className="wrap review-layout">
      <div>
        <p className="label">Selected TrustATrader reviews</p>
        <h2 id="reviews-title">What my customers say</h2>
      </div>
      <div className="review-cards">
        {reviews.map(({ name, date, work, quote }) =>
          <figure key={date}>
            <div className="stars" role="img" aria-label="5 out of 5 stars">
              {[1,2,3,4,5].map(n => <FaStar key={n} aria-hidden="true"/>)}
            </div>
            <blockquote cite={profile}>“{quote}”</blockquote>
            <figcaption>
              <strong>{name}</strong>
              <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
              <div>{work}</div>
            </figcaption>
          </figure>
        )}
      </div>
      <a href={profile} target="_blank" rel="noopener noreferrer">Read all reviews on TrustATrader <FiArrowUpRight aria-hidden="true"/></a>
    </div>
  </section>
}
