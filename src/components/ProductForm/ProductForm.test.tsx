import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '../../mocks/server'
import { ProductForm } from './ProductForm'
import { errorHandlers } from '../../mocks/handlers'

async function fillAndSubmitForm() {
  await userEvent.type(screen.getByLabelText('Nome'), 'Teclado')
  await userEvent.type(screen.getByLabelText('Preço'), '250')
  await userEvent.type(screen.getByLabelText('Descrição'), 'Teclado mecânico')
  await userEvent.click(screen.getByRole('button', { name: /criar produto/i }))
}

describe('ProductForm', () => {
  it('renderiza o formulário corretamente', () => {
    render(<ProductForm />)
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
    expect(screen.getByLabelText('Preço')).toBeInTheDocument()
    expect(screen.getByLabelText('Descrição')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /criar produto/i }),
    ).toBeInTheDocument()
  })

  it('exibe sucesso após submissão válida', async () => {
    render(<ProductForm />)
    await fillAndSubmitForm()

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(
        'Produto criado com sucesso!',
      )
    })
  })

  it('desabilita o botão enquanto envia', async () => {
    server.use(http.post('/api/products', () => new Promise(() => {})))

    render(<ProductForm />)

    await userEvent.type(screen.getByLabelText('Nome'), 'Teclado')
    await userEvent.type(screen.getByLabelText('Preço'), '250')
    await userEvent.type(screen.getByLabelText('Descrição'), 'Teclado mecânico')

    const button = screen.getByRole('button', { name: /criar produto/i })
    await userEvent.click(button)

    expect(button).toBeDisabled()
  })

  it('exibe erro quando a API retorna falha', async () => {
    server.use(errorHandlers.createProduct)

    render(<ProductForm />)
    await fillAndSubmitForm()

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Erro ao criar produto',
      )
    })
  })

  it('limpa o formulário após sucesso', async () => {
    render(<ProductForm />)
    await fillAndSubmitForm()

    await waitFor(() => {
      expect(screen.getByRole('status')).toBeInTheDocument()
    })

    expect(screen.getByLabelText('Nome')).toHaveValue('')
  })

  it('should enable submit button when form is valid', async () => {
    render(<ProductForm />)
    const button = screen.getByRole('button', { name: /criar produto/i })
    const inputName = screen.getByLabelText('Nome')
    const inputPrice = screen.getByLabelText('Preço')
    const inputDescription = screen.getByLabelText('Descrição')

    expect(button).toBeDisabled()

    await userEvent.type(inputName, 'Monitor')
    await userEvent.type(inputPrice, '1000')
    await userEvent.type(inputDescription, 'Monitor 24 polegadas')

    expect(button).toBeEnabled()
  })
})
