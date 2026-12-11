export type IngredientType = 'bread' | 'meat' | 'cheese' | 'sauce' | 'extra'
export type IngredientTag = 'fresh' | 'spicy' | 'special' | 'classic'

export interface Ingredient {
  id: string
  name: string
  type: IngredientType
  price: number
  image: string
  tags?: IngredientTag[]
}
