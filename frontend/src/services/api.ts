import type { User } from '../types/User'
import type { Product } from '../types/Product'
import type { Ingredient } from '../types/Ingredient'

export type ApiResult<T> = { ok: true; data: T } | { ok: false; message: string; status?: number }

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: unknown
  token?: string
}

// TODO: Restore when backend integration is available.
// Default was: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8883'

/** Throws until a real backend is wired. Keeps call sites type-safe. */
function notImplemented(methodName: string): never {
  throw new Error(
    `${methodName} is not implemented yet. Backend integration is pending.`,
  )
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  user: User
  token?: string
}

export interface OrderRequestItem {
  productId: string
  quantity: number
  price: number
  customIngredients?: string[]
}

export interface OrderRequest {
  items: OrderRequestItem[]
  total: number
}

export interface OrderResponse {
  orderId: string
}

export interface BackendOrder {
  id: number
  customerEmail: string
  total: number
  status: string
  date?: string
  itemsSummary?: string
}

export interface StatusRequest {
  status: string
}

export interface CreateCustomBurgerRequest {
  name: string
  ingredientIds: string[]
}

/** Shape used by the admin custom-burger table (future backend DTO). */
export interface CustomBurger {
  id: string
  name: string
  userEmail: string
  ingredients: string
  price?: number
  status: string
}

/**
 * API layer prepared for future backend integration.
 * Methods keep their original signatures but do not perform HTTP calls yet.
 */
export const api = {
  // TODO: Reintroduce shared fetch helper when backend is available.
  request: async <T>(_path: string, _options: RequestOptions = {}): Promise<ApiResult<T>> => {
    notImplemented('request')
  },

  // Auth
  login: async (_credentials: LoginRequest): Promise<ApiResult<LoginResponse>> => {
    // TODO: POST /session/login
    notImplemented('login')
  },
  checkSession: async (): Promise<ApiResult<LoginResponse>> => {
    // TODO: GET /session/login
    notImplemented('checkSession')
  },
  logout: async (): Promise<ApiResult<{ user: null; message: string }>> => {
    // TODO: POST/GET /session/logout
    notImplemented('logout')
  },

  // Products
  getProducts: async (_category?: string): Promise<ApiResult<Product[]>> => {
    // TODO: GET /products
    notImplemented('getProducts')
  },
  getProduct: async (_id: string): Promise<ApiResult<Product>> => {
    // TODO: GET /products/:id
    notImplemented('getProduct')
  },
  createProduct: async (_product: Product): Promise<ApiResult<Product>> => {
    // TODO: POST /products
    notImplemented('createProduct')
  },
  updateProduct: async (_id: string, _product: Product): Promise<ApiResult<Product>> => {
    // TODO: PUT /products/:id
    notImplemented('updateProduct')
  },
  deleteProduct: async (_id: string): Promise<ApiResult<void>> => {
    // TODO: DELETE /products/:id
    notImplemented('deleteProduct')
  },

  // Ingredients
  getIngredients: async (_type?: string): Promise<ApiResult<Ingredient[]>> => {
    // TODO: GET /ingredients
    notImplemented('getIngredients')
  },
  getIngredient: async (_id: string): Promise<ApiResult<Ingredient>> => {
    // TODO: GET /ingredients/:id
    notImplemented('getIngredient')
  },
  createIngredient: async (_ingredient: Ingredient): Promise<ApiResult<Ingredient>> => {
    // TODO: POST /ingredients
    notImplemented('createIngredient')
  },
  updateIngredient: async (
    _id: string,
    _ingredient: Ingredient,
  ): Promise<ApiResult<Ingredient>> => {
    // TODO: PUT /ingredients/:id
    notImplemented('updateIngredient')
  },
  deleteIngredient: async (_id: string): Promise<ApiResult<void>> => {
    // TODO: DELETE /ingredients/:id
    notImplemented('deleteIngredient')
  },

  // Custom Burgers
  createCustomBurger: async (
    _payload: CreateCustomBurgerRequest,
  ): Promise<ApiResult<CustomBurger>> => {
    // TODO: POST /custom-burgers
    notImplemented('createCustomBurger')
  },
  getMyCustomBurgers: async (_email: string): Promise<ApiResult<CustomBurger[]>> => {
    // TODO: GET /custom-burgers/user/:email
    notImplemented('getMyCustomBurgers')
  },
  getAllCustomBurgers: async (): Promise<ApiResult<CustomBurger[]>> => {
    // TODO: GET /custom-burgers
    notImplemented('getAllCustomBurgers')
  },
  approveCustomBurger: async (_id: string): Promise<ApiResult<CustomBurger>> => {
    // TODO: PUT /custom-burgers/:id/approve
    notImplemented('approveCustomBurger')
  },
  rejectCustomBurger: async (_id: string): Promise<ApiResult<CustomBurger>> => {
    // TODO: PUT /custom-burgers/:id/reject
    notImplemented('rejectCustomBurger')
  },
  deleteCustomBurger: async (_id: string): Promise<ApiResult<void>> => {
    // TODO: DELETE /custom-burgers/:id
    notImplemented('deleteCustomBurger')
  },

  // Orders
  getOrders: async (): Promise<ApiResult<BackendOrder[]>> => {
    // TODO: GET /orders
    notImplemented('getOrders')
  },
  createOrder: async (_order: OrderRequest): Promise<ApiResult<OrderResponse>> => {
    // TODO: POST /orders
    notImplemented('createOrder')
  },
  updateOrderStatus: async (
    _id: number,
    _status: string,
  ): Promise<ApiResult<BackendOrder>> => {
    // TODO: PUT /orders/:id/status
    notImplemented('updateOrderStatus')
  },
}
