import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { UserEvent } from '@testing-library/user-event'
import { assert, describe, expect, it, vi } from 'vitest'
import profile from '../data/profile'
import ContactForm from './ContactForm'

async function fillAndSubmit(user: UserEvent) {
  await user.type(screen.getByLabelText('Nome'), 'Ana')
  await user.type(screen.getByLabelText('E-mail'), 'ana@example.com')
  await user.type(screen.getByLabelText('Mensagem'), 'Olá!')
  await user.click(screen.getByRole('button', { name: 'Enviar mensagem' }))
}

function mockFetch(response: () => Promise<Response>) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(response)
}

function formspreeAnswer(status: number) {
  return new Response(null, { status })
}

describe('ContactForm', () => {
  it('sends the message to Formspree as JSON and clears the form', async () => {
    const fetchSpy = mockFetch(() => Promise.resolve(formspreeAnswer(200)))
    const user = userEvent.setup()
    render(<ContactForm />)

    await fillAndSubmit(user)

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Mensagem enviada!',
    )
    expect(fetchSpy).toHaveBeenCalledWith(
      profile.contactFormEndpoint,
      expect.objectContaining({
        method: 'POST',
        headers: { Accept: 'application/json' },
      }),
    )
    const body = fetchSpy.mock.calls[0]?.[1]?.body
    assert(
      body instanceof FormData,
      'Expected the form to be sent as FormData.',
    )
    expect(body.get('email')).toBe('ana@example.com')
    expect(screen.getByLabelText('Nome')).toHaveValue('')
  })

  it('disables the button while sending', async () => {
    let finish: (response: Response) => void = () => undefined
    mockFetch(
      () =>
        new Promise((resolve) => {
          finish = resolve
        }),
    )
    const user = userEvent.setup()
    render(<ContactForm />)

    await fillAndSubmit(user)

    expect(screen.getByRole('button', { name: 'Enviando...' })).toBeDisabled()
    finish(formspreeAnswer(200))
    expect(
      await screen.findByRole('button', { name: 'Enviar mensagem' }),
    ).toBeEnabled()
  })

  it('shows an error and keeps what was typed when Formspree refuses', async () => {
    mockFetch(() => Promise.resolve(formspreeAnswer(422)))
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    render(<ContactForm />)

    await fillAndSubmit(user)

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Não foi possível enviar agora.',
    )
    expect(screen.getByLabelText('Nome')).toHaveValue('Ana')
    expect(consoleError).toHaveBeenCalledWith(
      new Error('Form submission failed with status 422'),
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
