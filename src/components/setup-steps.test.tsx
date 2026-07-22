import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SetupSteps } from '@/components/setup-steps'

describe('SetupSteps', () => {
  it('renders the section heading', () => {
    render(<SetupSteps />)
    expect(
      screen.getByRole('heading', { name: /how this project was built/i }),
    ).toBeInTheDocument()
  })

  it('renders each build step card', () => {
    render(<SetupSteps />)
    expect(screen.getByText(/the problem statement/i)).toBeInTheDocument()
    expect(screen.getByText(/scaffold the project with vite/i)).toBeInTheDocument()
    expect(screen.getByText(/set up supabase/i)).toBeInTheDocument()
    expect(screen.getByText(/protected admin route/i)).toBeInTheDocument()
  })

  it('explains the anon key in plain terms', () => {
    render(<SetupSteps />)
    expect(screen.getByText(/what is the anon key/i)).toBeInTheDocument()
  })
})
