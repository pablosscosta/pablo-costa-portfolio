import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import profile from '../data/profile'
import ContactForm from './ContactForm'

async function fillAndSubmit(user) {
  await user.type(screen.getByLabelText('Nome'), 'Ana')
  await user.type(screen.getByLabelText('E-mail'), 'ana@example.com')
  await user.type(screen.getByLabelText('Mensagem'), 'Olá!')
  await user.click(screen.getByRole('button', { name: 'Enviar mensagem' }))
}

function mockFetch(response) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(response)
}

describe('ContactForm', () => {
  it('sends the message to Formspree as JSON and clears the form', async () => {
    const fetchSpy = mockFetch(() => Promise.resolve({ ok: true }))
    const user = userEvent.setup()
    render(<ContactForm />)

    await fillAndSubmit(user)

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Mensagem enviada!',
    )
    const [url, options] = fetchSpy.mock.calls[0]
    expect(url).toBe(profile.contactFormEndpoint)
    expect(options.method).toBe('POST')
    expect(options.headers).toEqual({ Accept: 'application/json' })
    expect(options.body.get('email')).toBe('ana@example.com')
    expect(screen.getByLabelText('Nome')).toHaveValue('')
  })

  it('disables the button while sending', async () => {
    let finish
    mockFetch(() => new Promise((resolve) => (finish = resolve)))
    const user = userEvent.setup()
    render(<ContactForm />)

    await fillAndSubmit(user)

    expect(screen.getByRole('button', { name: 'Enviando...' })).toBeDisabled()
    finish({ ok: true })
    expect(
      await screen.findByRole('button', { name: 'Enviar mensagem' }),
    ).toBeEnabled()
  })

  it('shows an error and keeps what was typed when Formspree refuses', async () => {
    mockFetch(() => Promise.resolve({ ok: false, status: 422 }))
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<ContactForm />)

    await fillAndSubmit(user)

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Não foi possível enviar agora.',
    )
    expect(screen.getByLabelText('Nome')).toHaveValue('Ana')
    expect(consoleError).toHaveBeenCalledWith(
      expect.objectContaining({ message: expect.stringContaining('422') }),
    )
  })

  it('shows an error when the network fails', async () => {
    mockFetch(() => Promise.reject(new TypeError('Failed to fetch')))
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<ContactForm />)

    await fillAndSubmit(user)

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Não foi possível enviar agora.',
    )
  })
})
