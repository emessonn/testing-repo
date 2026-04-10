import { useCallback, useEffect, useState } from 'react'
import {
  createProduct,
  deleteProduct,
  fetchProducts,
} from '../services/productService'
import type { CreateProductInput, Product } from '../types/product'

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successRemove, setSuccessRemove] = useState<boolean>(false)
  const [errorRemove, setErrorRemove] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchProducts()
      setProducts(data)
    } catch {
      setError('Erro ao carregar produtos')
    } finally {
      setLoading(false)
    }
  }, [])

  const add = useCallback(async (input: CreateProductInput) => {
    setLoading(true)
    setError(null)
    try {
      const product = await createProduct(input)
      setProducts((prev) => [...prev, product])
      return product
    } catch (error) {
      setError('Erro ao criar produto')
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  const remove = useCallback(async (id: number) => {
    try {
      await deleteProduct(id)
      setSuccessRemove(true)
      setProducts((prev) => prev.filter((p) => p.id !== id))
    } catch (error) {
      setErrorRemove('Erro ao deletar produto')
    } finally {
      setTimeout(() => {
        setSuccessRemove(false)
        setErrorRemove(null)
      }, 2000)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return {
    products,
    loading,
    error,
    reload: load,
    add,
    remove,
    successRemove,
    errorRemove,
  }
}
