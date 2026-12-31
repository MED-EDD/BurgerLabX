export type ProductCategory = 'burger' | 'side' | 'drink' | 'dessert'

export interface Product {
  id: string
  name: string
  description: string
  ingredients: string[]
  price: number
  image: string
  category: ProductCategory
  customIngredientIds?: string[]
}

