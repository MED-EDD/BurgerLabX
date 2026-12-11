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
