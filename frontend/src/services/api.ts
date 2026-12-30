import type { User } from '../types/User'
import type { Product } from '../types/Product'
import type { Ingredient } from '../types/Ingredient'
import type {
  BurgerReactionType,
  PublishedCommunityBurger,
} from '../types/CommunityBurger'

export type ApiResult<T> = { ok: true; data: T } | { ok: false; message: string; status?: number }

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  body?: unknown
  token?: string
}

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8883'
).replace(/\/+$/, '')

/** Keeps API errors in the same result shape as successful responses. */
function notImplemented(methodName: string): never {
  throw new Error(
    `${methodName} is not implemented yet. Backend integration is pending.`,
  )
}

function getErrorMessage(body: string, status: number): string {
  if (!body) return `Request failed with status ${status}`

  try {
    const parsed: unknown = JSON.parse(body)
    if (typeof parsed === 'object' && parsed !== null) {
      const errorBody = parsed as Record<string, unknown>
      for (const key of ['detail', 'message', 'title', 'error']) {
        const value = errorBody[key]
        if (typeof value === 'string' && value.trim()) return value
      }
    }
  } catch {
    return body
  }

  return body
}

async function requestJson<T>(
  path: string,
  options: RequestOptions = {},
): Promise<ApiResult<T>> {
  try {
    const headers = new Headers({ Accept: 'application/json' })
    if (options.body !== undefined) {
      headers.set('Content-Type', 'application/json')
    }
    if (options.token) {
      headers.set('Authorization', `Bearer ${options.token}`)
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: options.method ?? 'GET',
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    })

    if (!response.ok) {
      return {
        ok: false,
        message: getErrorMessage(await response.text(), response.status),
        status: response.status,
      }
    }

    if (response.status === 204) {
      return { ok: true, data: undefined as T }
    }

    return { ok: true, data: (await response.json()) as T }
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : 'Network request failed',
    }
  }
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
  userId: string
}

/** Shape used by the admin custom-burger table. */
export interface CustomBurger {
  id: string
  name: string
  userEmail: string
  ingredients: string
  price?: number
  status: string
}

/** API methods retain one shared request boundary and typed result shape. */
export const api = {
  request: <T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> =>
    requestJson<T>(path, options),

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
  getProducts: (category?: string): Promise<ApiResult<Product[]>> => {
    const query = category ? `?category=${encodeURIComponent(category)}` : ''
    return requestJson<Product[]>(`/api/products${query}`)
  },
  getProduct: (id: string): Promise<ApiResult<Product>> =>
    requestJson<Product>(`/api/products/${encodeURIComponent(id)}`),
  createProduct: (product: Product): Promise<ApiResult<Product>> =>
    requestJson<Product>('/api/products', {
      method: 'POST',
      body: product,
    }),
  updateProduct: (id: string, product: Product): Promise<ApiResult<Product>> =>
    requestJson<Product>(`/api/products/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: product,
    }),
  deleteProduct: (id: string): Promise<ApiResult<void>> =>
    requestJson<void>(`/api/products/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  // Ingredients
  getIngredients: (type?: string): Promise<ApiResult<Ingredient[]>> => {
    const query = type ? `?type=${encodeURIComponent(type)}` : ''
    return requestJson<Ingredient[]>(`/api/ingredients${query}`)
  },
  getIngredient: (id: string): Promise<ApiResult<Ingredient>> =>
    requestJson<Ingredient>(`/api/ingredients/${encodeURIComponent(id)}`),
  createIngredient: (ingredient: Ingredient): Promise<ApiResult<Ingredient>> =>
    requestJson<Ingredient>('/api/ingredients', {
      method: 'POST',
      body: ingredient,
    }),
  updateIngredient: (
    id: string,
    ingredient: Ingredient,
  ): Promise<ApiResult<Ingredient>> =>
    requestJson<Ingredient>(`/api/ingredients/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: ingredient,
    }),
  deleteIngredient: (id: string): Promise<ApiResult<void>> =>
    requestJson<void>(`/api/ingredients/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),

  // Custom Burgers
  createCustomBurger: (payload: CreateCustomBurgerRequest): Promise<ApiResult<CustomBurger>> =>
    requestJson<CustomBurger>('/api/custom-burgers', {
      method: 'POST',
      body: payload,
    }),
  getMyCustomBurgers: async (_email: string): Promise<ApiResult<CustomBurger[]>> => {
    // TODO: GET /custom-burgers/user/:email
    notImplemented('getMyCustomBurgers')
  },
  getAllCustomBurgers: (): Promise<ApiResult<CustomBurger[]>> =>
    requestJson<CustomBurger[]>('/api/custom-burgers'),
  approveCustomBurger: (id: string): Promise<ApiResult<CustomBurger>> =>
    requestJson<CustomBurger>(`/api/custom-burgers/${encodeURIComponent(id)}/approve`, {
      method: 'PUT',
    }),
  rejectCustomBurger: async (_id: string): Promise<ApiResult<CustomBurger>> => {
    // TODO: PUT /custom-burgers/:id/reject
    notImplemented('rejectCustomBurger')
  },
  deleteCustomBurger: async (_id: string): Promise<ApiResult<void>> => {
    // TODO: DELETE /custom-burgers/:id
    notImplemented('deleteCustomBurger')
  },
  getPublishedCustomBurgers: (userId: string): Promise<ApiResult<PublishedCommunityBurger[]>> =>
    requestJson<PublishedCommunityBurger[]>(
      `/api/custom-burgers/published?userId=${encodeURIComponent(userId)}`,
    ),
  setBurgerReaction: (
    burgerId: string,
    userId: string,
    type: BurgerReactionType,
  ): Promise<ApiResult<PublishedCommunityBurger>> =>
    requestJson<PublishedCommunityBurger>(
      `/api/custom-burgers/${encodeURIComponent(burgerId)}/reaction`,
      { method: 'PUT', body: { userId, type } },
    ),
  removeBurgerReaction: (
    burgerId: string,
    userId: string,
  ): Promise<ApiResult<PublishedCommunityBurger>> =>
    requestJson<PublishedCommunityBurger>(
      `/api/custom-burgers/${encodeURIComponent(burgerId)}/reaction?userId=${encodeURIComponent(userId)}`,
      { method: 'DELETE' },
    ),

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
