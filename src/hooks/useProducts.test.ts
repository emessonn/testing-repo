import { renderHook, waitFor } from '@testing-library/react'
import { expect, it, describe } from 'vitest'
import { useProducts } from './useProducts'
import { act } from 'react'
import { server } from '../mocks/server'
import { errorHandlers } from '../mocks/handlers'

describe('useProducts', () => {
  it('should load products when init', async () => {
    const { result } = renderHook(() => useProducts())

    expect(result.current.loading).toBe(true)
    expect(result.current.products).toHaveLength(0)

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
      expect(result.current.products).toHaveLength(2)
    })
  })

  it('should can add product', async () => {
    const { result } = renderHook(() => useProducts())

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    await act(async () => {
      await result.current.add({
        name: 'Mouse',
        price: 25,
        description: 'Mouse',
      })
    })

    await waitFor(() => {
      expect(result.current.products).toHaveLength(3)
    })
  })

  it('should give an error when add product fail', async () => {
    server.use(errorHandlers.createProduct)

    const { result } = renderHook(useProducts)

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    await act(async () => {
      await expect(
        result.current.add({
          name: 'Mousepad',
          price: 42,
          description: 'Mousepad Fallen',
        }),
      ).rejects.toThrow()
    })

    await waitFor(() => {
      expect(result.current.error).toBe('Erro ao criar produto')
      expect(result.current.products).toHaveLength(2)
    })
  })
})
