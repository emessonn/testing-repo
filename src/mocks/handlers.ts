import { http, HttpResponse } from 'msw'
import type { CreateProductInput, Product } from '../types/product'

const INITIAL_PRODUCTS: Product[] = [
  { id: 1, name: 'Notebook', price: 4500, description: 'Notebook i7' },
  { id: 2, name: 'Mouse', price: 150, description: 'Mouse sem fio' },
]

let products: Product[] = [...INITIAL_PRODUCTS]

export function resetMockDatabase() {
  products = [...INITIAL_PRODUCTS]
}

export const handlers = [
  http.get('/api/products', () => {
    return HttpResponse.json(products)
  }),

  http.post('/api/products', async ({ request }) => {
    const body = (await request.json()) as CreateProductInput
    const newProduct: Product = { id: products.length + 1, ...body }
    products.push(newProduct)
    return HttpResponse.json(newProduct, { status: 201 })
  }),

  http.delete('/api/products/:id', async ({ request }) => {
    const url = new URL(request.url)
    const id = url.searchParams.get('id')
    const newProds = products.filter((p) => p.id !== Number(id))
    return HttpResponse.json(newProds, { status: 200 })
  }),
]

// Handlers para simular erros — use nos testes com server.use(errorHandlers.getProducts)
export const errorHandlers = {
  getProducts: http.get('/api/products', () =>
    HttpResponse.json({ message: 'Erro ao buscar produtos' }, { status: 500 }),
  ),
  createProduct: http.post('/api/products', () =>
    HttpResponse.json({ message: 'Erro ao criar produto' }, { status: 500 }),
  ),
  deleteProduct: http.delete('/api/products/:id', () =>
    HttpResponse.json({ message: 'Erro ao deletar produto' }, { status: 500 }),
  ),
}
