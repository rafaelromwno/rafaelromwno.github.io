import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the hero in Portuguese and toggles to English', () => {
    localStorage.setItem('language', 'pt')
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Software Engineer Intern no Nubank')

    fireEvent.click(screen.getAllByRole('button', { name: 'Mudar idioma' })[0])
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Software Engineer Intern at Nubank')
    expect(document.documentElement.lang).toBe('en')
  })

  it('opens the command palette with Ctrl+K', () => {
    localStorage.setItem('language', 'en')
    render(<App />)
    fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
    expect(screen.getByPlaceholderText('Search a section or action...')).toBeInTheDocument()
  })
})
