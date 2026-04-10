import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { server } from '../../mocks/server'
import { ProductList } from './ProductList'
import { errorHandlers } from '../../mocks/handlers'

describe('ProductList', () => {
  it('should render a search input', async () => {
    render(<ProductList />)
    expect(await screen.findByRole('searchbox')).toBeInTheDocument()
    expect(screen.getByRole('searchbox')).toHaveAttribute(
      'placeholder',
      'Buscar produto...',
    )
  })

  it('should filter list when user type in search', async () => {
    render(<ProductList />)
    const searchInput = await screen.findByRole('searchbox')

    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: /deletar/i })).toHaveLength(
        2,
      )
    })

    await userEvent.type(searchInput, 'Mouse')

    expect(screen.getByText('Mouse')).toBeInTheDocument()
    expect(screen.queryByText(/Notebook/i)).not.toBeInTheDocument()

    expect(screen.getAllByRole('button', { name: /deletar/i })).toHaveLength(1)
  })

  it('exibe loading enquanto busca os produtos', () => {
    render(<ProductList />)
    expect(screen.getByText('Carregando...')).toBeInTheDocument()
  })

  it('exibe a lista de produtos após carregar', async () => {
    render(<ProductList />)

    await waitFor(() => {
      expect(screen.getByText('Notebook')).toBeInTheDocument()
      expect(screen.getByText('Mouse')).toBeInTheDocument()
    })

    expect(screen.getByText('Produtos (2)')).toBeInTheDocument()
  })

  it('renderiza botão para excluir produto', async () => {
    render(<ProductList />)

    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: /deletar/i })).toHaveLength(
        2,
      )
    })
  })

  it('exibir mensagem ao dar erro ao deletar produto', async () => {
    server.use(errorHandlers.deleteProduct)

    render(<ProductList />)

    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: /deletar/i })).toHaveLength(
        2,
      )
    })
    await userEvent.click(
      screen.getAllByRole('button', { name: /deletar/i })[0],
    )
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Erro ao deletar produto',
      )
    })
  })

  it('permite deletar um produto', async () => {
    render(<ProductList />)
    await waitFor(() => {
      expect(screen.getAllByRole('button', { name: /deletar/i })).toHaveLength(
        2,
      )
    })
    await userEvent.click(
      screen.getAllByRole('button', { name: /deletar/i })[0],
    )
    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(
        'Produto deletado com sucesso!',
      )
    })
  })

  it('exibe mensagem de erro quando a API falha', async () => {
    server.use(
      http.get('/api/products', () =>
        HttpResponse.json({ message: 'Server Error' }, { status: 500 }),
      ),
    )

    render(<ProductList />)

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Erro ao carregar produtos',
      )
    })
  })

  it('recarrega os produtos ao clicar em "Tentar novamente"', async () => {
    server.use(
      http.get('/api/products', () =>
        HttpResponse.json({ message: 'Server Error' }, { status: 500 }),
      ),
    )

    render(<ProductList />)
    await screen.findByRole('alert')

    // Restaura handler de sucesso
    server.resetHandlers()

    await userEvent.click(
      screen.getByRole('button', { name: /tentar novamente/i }),
    )

    await waitFor(() => {
      expect(screen.getByText('Notebook')).toBeInTheDocument()
    })
  })

  it('exibe mensagem quando não há produtos', async () => {
    server.use(http.get('/api/products', () => HttpResponse.json([])))

    render(<ProductList />)

    await waitFor(() => {
      expect(screen.getByText('Nenhum produto encontrado')).toBeInTheDocument()
    })
  })
})
