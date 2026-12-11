import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Header from './Header'

describe('Header', () => {
  it('links to the sections that exist on the page', () => {
    render(<Header />)

    const navigation = screen.getByRole('navigation', {
      name: 'Navegação principal',
    })
    const links = within(navigation).getAllByRole('link')
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#projects',
      '#about',
      '#contact',
    ])
    expect(
      within(navigation).queryByRole('link', { name: 'Tecnologias' }),
    ).toBeNull()
  })

  it('shows the name as the brand, linking to the top', () => {
    render(<Header />)

    expect(
      screen.getByRole('link', { name: 'Pablo Costa - Início' }),
    ).toHaveAttribute('href', '#home')
  })

  it('opens and closes the mobile menu', async () => {
    const user = userEvent.setup()
    render(<Header />)

    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')

    await user.click(screen.getByRole('button', { name: 'Fechar menu' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})
