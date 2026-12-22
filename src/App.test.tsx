import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('REDDY FARM website', () => {
  it('renders the hero headline, tagline, and all major sections', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: /reddy farm/i })).toBeInTheDocument()
    expect(screen.getByText(/welcome to/i)).toBeInTheDocument()
    expect(screen.getAllByText(/rooted in tradition\. growing with technology\./i).length).toBeGreaterThan(0)

    expect(screen.getByRole('heading', { name: /our story, our roots\./i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /the people behind reddy farm/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /five divisions/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /modern tools\. smarter farming\./i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /training, awards & farm life\./i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /direct farm enquiries\./i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /let's grow together\./i })).toBeInTheDocument()
  })

  it('lists all five farm divisions under the main brand', () => {
    render(<App />)
    const divisionsSection = document.getElementById('divisions')!
    const scoped = within(divisionsSection)

    expect(scoped.getByText('REDDY GOAT FARM')).toBeInTheDocument()
    expect(scoped.getByText('REDDY SUGARCANE FARM')).toBeInTheDocument()
    expect(scoped.getByText('REDDY TOMATO FARM')).toBeInTheDocument()
    expect(scoped.getByText('SEASONAL CROPS')).toBeInTheDocument()
    expect(scoped.getByText('REDDY AGRO SERVICES')).toBeInTheDocument()
  })

  it('renders a working enquiry form submit control', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: /prepare whatsapp enquiry/i })).toBeInTheDocument()
  })

  it('does not advertise mechanical sugarcane harvester services', () => {
    render(<App />)
    expect(screen.queryByText(/harvesting machinery/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/mechanical harvester/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/agricultural harvesting support/i)).not.toBeInTheDocument()
  })
})
