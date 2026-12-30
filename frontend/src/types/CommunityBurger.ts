export interface CommunityBurger {
  id: string
  name: string
  image: string
  creator: {
    nickname: string
    avatar: string
  }
  rating: number
  ratingCount: number
  likes: number
  ingredients: string[]
  price: number
}

export type BurgerReactionType = 'LIKE' | 'DISLIKE'

export interface PublishedCommunityBurger {
  id: string
  name: string
  ingredients: string[]
  creator: string
  likes: number
  dislikes: number
  currentUserReaction: BurgerReactionType | null
}
