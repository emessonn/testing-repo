import { ProductForm } from './components/ProductForm/ProductForm'
import { ProductList } from './components/ProductList/ProductList'

export function App() {
  return (
    <main>
      <h1>Gerenciador de Produtos</h1>
      <ProductForm />
      <ProductList />
    </main>
  )
}
