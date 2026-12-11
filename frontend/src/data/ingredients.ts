import type { Ingredient } from '../types/Ingredient'

const defaultIngredientImage = '/images/ingredient-default.svg'

export const ingredients: Ingredient[] = [
  { id: 'brioche', name: 'Brioche Bun', type: 'bread', price: 1.2, image: defaultIngredientImage, tags: ['classic'] },
  { id: 'sesame', name: 'Sesame Bun', type: 'bread', price: 1.1, image: defaultIngredientImage, tags: ['classic'] },
  { id: 'potato', name: 'Potato Bun', type: 'bread', price: 1.15, image: defaultIngredientImage, tags: ['special'] },

  { id: 'beef', name: 'Beef Patty', type: 'meat', price: 3.4, image: defaultIngredientImage, tags: ['classic'] },
  { id: 'chicken', name: 'Chicken Patty', type: 'meat', price: 3.1, image: defaultIngredientImage, tags: ['fresh'] },
  { id: 'plant', name: 'Plant Protein', type: 'meat', price: 3.3, image: defaultIngredientImage, tags: ['fresh'] },

  { id: 'cheddar', name: 'Cheddar', type: 'cheese', price: 1.0, image: defaultIngredientImage, tags: ['classic'] },
  { id: 'swiss', name: 'Swiss', type: 'cheese', price: 1.1, image: defaultIngredientImage, tags: ['fresh'] },
  { id: 'pepperjack', name: 'Pepper Jack', type: 'cheese', price: 1.2, image: defaultIngredientImage, tags: ['spicy'] },

  { id: 'ketchup', name: 'Ketchup', type: 'sauce', price: 0.25, image: defaultIngredientImage, tags: ['classic'] },
  { id: 'mayo', name: 'Mayo', type: 'sauce', price: 0.25, image: defaultIngredientImage, tags: ['classic'] },
  { id: 'lab', name: 'Lab Sauce', type: 'sauce', price: 0.45, image: defaultIngredientImage, tags: ['special'] },
  { id: 'chipotle', name: 'Chipotle', type: 'sauce', price: 0.5, image: defaultIngredientImage, tags: ['spicy'] },
  { id: 'herb', name: 'Herb Mayo', type: 'sauce', price: 0.5, image: defaultIngredientImage, tags: ['fresh'] },

  { id: 'lettuce', name: 'Lettuce', type: 'extra', price: 0.4, image: defaultIngredientImage, tags: ['fresh'] },
  { id: 'tomato', name: 'Tomato', type: 'extra', price: 0.45, image: defaultIngredientImage, tags: ['fresh'] },
  { id: 'pickles', name: 'Pickles', type: 'extra', price: 0.35, image: defaultIngredientImage, tags: ['classic'] },
  { id: 'jalapeno', name: 'Jalapeño', type: 'extra', price: 0.55, image: defaultIngredientImage, tags: ['spicy'] },
  { id: 'onion', name: 'Onion', type: 'extra', price: 0.3, image: defaultIngredientImage, tags: ['classic'] },
  { id: 'bacon', name: 'Bacon', type: 'extra', price: 1.3, image: defaultIngredientImage, tags: ['special'] },
]
