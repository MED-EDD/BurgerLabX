import type { Ingredient } from '../types/Ingredient'

const defaultIngredientImage = '/images/samples/ingredient-default.svg'

const ingredientImages: Record<string, string> = {
  brioche: '/images/ingredients/brioche-top.png',
  sesame: '/images/ingredients/sesame-top.png',
  potato: '/images/ingredients/potato-top.png',
  beef: '/images/ingredients/beef-patty.png',
  chicken: '/images/ingredients/chicken-patty.png',
  plant: '/images/ingredients/plant-patty.png',
  cheddar: '/images/ingredients/cheddar.png',
  swiss: '/images/ingredients/swiss.png',
  pepperjack: '/images/ingredients/pepperjack.png',
  ketchup: '/images/ingredients/ketchup.png',
  mayo: '/images/ingredients/mayo.png',
  lab: '/images/ingredients/lab-sauce.png',
  chipotle: '/images/ingredients/chipotle.png',
  herb: '/images/ingredients/herb-mayo.png',
  lettuce: '/images/ingredients/lettuce.png',
  tomato: '/images/ingredients/tomato.png',
  pickles: '/images/ingredients/pickles.png',
  jalapeno: '/images/ingredients/jalapeno.png',
  onion: '/images/ingredients/onion.png',
  bacon: '/images/ingredients/bacon.png',
}

export function getIngredientImage(id: string, fallback = defaultIngredientImage): string {
  const image = ingredientImages[id]
  if (image) return image

  return fallback === '/images/ingredient-default.svg'
    ? defaultIngredientImage
    : fallback
}

export const ingredients: Ingredient[] = [
  { id: 'brioche', name: 'Brioche Bun', type: 'bread', price: 1.2, image: getIngredientImage('brioche'), tags: ['classic'] },
  { id: 'sesame', name: 'Sesame Bun', type: 'bread', price: 1.1, image: getIngredientImage('sesame'), tags: ['classic'] },
  { id: 'potato', name: 'Potato Bun', type: 'bread', price: 1.15, image: getIngredientImage('potato'), tags: ['special'] },

  { id: 'beef', name: 'Beef Patty', type: 'meat', price: 3.4, image: getIngredientImage('beef'), tags: ['classic'] },
  { id: 'chicken', name: 'Chicken Patty', type: 'meat', price: 3.1, image: getIngredientImage('chicken'), tags: ['fresh'] },
  { id: 'plant', name: 'Plant Protein', type: 'meat', price: 3.3, image: getIngredientImage('plant'), tags: ['fresh'] },

  { id: 'cheddar', name: 'Cheddar', type: 'cheese', price: 1.0, image: getIngredientImage('cheddar'), tags: ['classic'] },
  { id: 'swiss', name: 'Swiss', type: 'cheese', price: 1.1, image: getIngredientImage('swiss'), tags: ['fresh'] },
  { id: 'pepperjack', name: 'Pepper Jack', type: 'cheese', price: 1.2, image: getIngredientImage('pepperjack'), tags: ['spicy'] },

  { id: 'ketchup', name: 'Ketchup', type: 'sauce', price: 0.25, image: getIngredientImage('ketchup'), tags: ['classic'] },
  { id: 'mayo', name: 'Mayo', type: 'sauce', price: 0.25, image: getIngredientImage('mayo'), tags: ['classic'] },
  { id: 'lab', name: 'Lab Sauce', type: 'sauce', price: 0.45, image: getIngredientImage('lab'), tags: ['special'] },
  { id: 'chipotle', name: 'Chipotle', type: 'sauce', price: 0.5, image: getIngredientImage('chipotle'), tags: ['spicy'] },
  { id: 'herb', name: 'Herb Mayo', type: 'sauce', price: 0.5, image: getIngredientImage('herb'), tags: ['fresh'] },

  { id: 'lettuce', name: 'Lettuce', type: 'extra', price: 0.4, image: getIngredientImage('lettuce'), tags: ['fresh'] },
  { id: 'tomato', name: 'Tomato', type: 'extra', price: 0.45, image: getIngredientImage('tomato'), tags: ['fresh'] },
  { id: 'pickles', name: 'Pickles', type: 'extra', price: 0.35, image: getIngredientImage('pickles'), tags: ['classic'] },
  { id: 'jalapeno', name: 'Jalapeño', type: 'extra', price: 0.55, image: getIngredientImage('jalapeno'), tags: ['spicy'] },
  { id: 'onion', name: 'Onion', type: 'extra', price: 0.3, image: getIngredientImage('onion'), tags: ['classic'] },
  { id: 'bacon', name: 'Bacon', type: 'extra', price: 1.3, image: getIngredientImage('bacon'), tags: ['special'] },
]
