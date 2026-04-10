import type { CreateProductInput, Product } from '../types/product'

const BASE_URL = '/api/products'

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(BASE_URL)
  if (!res.ok) throw new Error('Erro ao buscar produtos')
  return res.json()
}

export async function createProduct(
  input: CreateProductInput,
): Promise<Product> {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  if (!res.ok) throw new Error('Erro ao criar produto')
  return res.json()
}

export async function deleteProduct(id: number): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Erro ao deletar produto')
}
