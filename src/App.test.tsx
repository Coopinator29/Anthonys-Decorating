import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('quote and navigation links lead to the intended sections', () => {
  const { container } = render(<App />)
  expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Decorating Services')
  expect(screen.getByRole('link', { name: 'Get a quote' }).getAttribute('href')).toBe('#contact')
  container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(link => {
    expect(container.querySelector(link.hash)).toBeTruthy()
  })
})

test('all call links dial the advertised UK mobile and quote drafts go to Anthony', () => {
  const { container } = render(<App />)
  const calls = container.querySelectorAll('a[href^="tel:"]')
  expect(calls.length).toBeGreaterThanOrEqual(2)
  calls.forEach(link => expect(link.getAttribute('href')).toBe('tel:+447545704060'))
  const address = 'anthony@anthonysdecorating.co.uk'
  expect(screen.getByRole('link', { name: address }).getAttribute('href')).toBe(`mailto:${address}`)
  const draft = screen.getByRole('link', { name: 'Email Anthony' }) as HTMLAnchorElement
  expect(new URL(draft.href).pathname).toBe('anthony@anthonysdecorating.co.uk')
  expect(new URL(draft.href).searchParams.get('body')).toContain('postcode')
})
