import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import App from './App'

test('renders the homepage, service area map and contact section', () => {
  const { container } = render(<App />)
  expect(screen.getByRole('heading', { level: 1, name: /Transform Your Space/i }).textContent).toContain("Anthony's Decorating")
  expect(container.querySelector('#service-area .leaflet-container')).toBeTruthy()
  expect(container.querySelector('#contact')).toBeTruthy()
})
