export interface Product {
  id: number
  name: string
  price: number
  description: string
}

export interface CreateProductInput {
  name: string
  price: number
  description: string
}
