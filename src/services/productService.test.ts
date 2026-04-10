import { describe, expect, it } from 'vitest'
import { fetchProducts } from './productService'
import { server } from '../mocks/server'
import { errorHandlers } from '../mocks/handlers'

describe('productService', () => {
  it('deve retornar uma lista de produtos', async () => {
    const products = await fetchProducts()
    expect(products).toHaveLength(2)
    expect(products[1].name).toBe('Mouse')
  })

  it('deve lançar erro quando a api falhar', async () => {
    server.use(errorHandlers.getProducts)
    await expect(fetchProducts()).rejects.toThrow('Erro ao buscar produtos')
  })
})
