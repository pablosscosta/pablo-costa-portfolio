import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Hero from './Hero'

describe('Hero', () => {
  it('presents Pablo as a full stack developer', () => {
    render(<Hero />)

    expect(screen.getByText('DESENVOLVEDOR FULL STACK')).toBeVisible()
  })

  it('leads to the projects section', () => {
    render(<Hero />)

    expect(
      screen.getByRole('link', { name: 'Conheça meus projetos' }),
    ).toHaveAttribute('href', '#projects')
  })
})
