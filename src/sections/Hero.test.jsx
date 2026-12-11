import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Hero from './Hero'

describe('Hero', () => {
  it('introduces Pablo as a full stack developer in the main heading', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Pablo Costa,\s*desenvolvedor full stack/,
      }),
    ).toBeVisible()
  })

  it('leads to the projects section', () => {
    render(<Hero />)

    expect(
      screen.getByRole('link', { name: 'Conheça meus projetos' }),
    ).toHaveAttribute('href', '#projects')
  })
})
