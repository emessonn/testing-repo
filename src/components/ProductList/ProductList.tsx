import { useState } from 'react'
import { useProducts } from '../../hooks/useProducts'

export function ProductList() {
  const [search, setSearch] = useState('')

  const {
    products,
    loading,
    error,
    reload,
    remove,
    successRemove,
    errorRemove,
  } = useProducts()
  if (loading) return <p>Carregando...</p>

  if (error)
    return (
      <div>
        <p role='alert'>{error}</p>
        <button onClick={reload}>Tentar novamente</button>
      </div>
    )

  return (
    <section aria-label='Lista de produtos'>
      <h2>Produtos ({products.length})</h2>

      {products.length === 0 ? (
        <p>Nenhum produto encontrado</p>
      ) : (
        <div>
          <input
            type='search'
            placeholder='Buscar produto...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <ul>
            {products
              .filter((product) =>
                product.name.toLowerCase().includes(search.toLowerCase()),
              )
              .map((product) => (
                <li key={product.id}>
                  <strong>{product.name}</strong>
                  <span> — R$ {product.price.toFixed(2)}</span>
                  <p>{product.description}</p>
                  <button onClick={() => remove(product.id)}>Deletar</button>
                </li>
              ))}
            {successRemove && (
              <p role='status'>Produto deletado com sucesso!</p>
            )}
            {errorRemove && <p role='alert'>{errorRemove}</p>}
          </ul>
        </div>
      )}
    </section>
  )
}
