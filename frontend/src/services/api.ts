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
}

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8883'
).replace(/\/+$/, '')

async function getCsrfToken(): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/api/session/csrf`, {
    headers: { Accept: 'application/json' },
    credentials: 'include',
  })
  if (!response.ok) {
    throw new Error(`Could not prepare secure request (${response.status})`)
  }
  const body: unknown = await response.json()
  if (
    typeof body !== 'object' ||
    body === null ||
    !('token' in body) ||
    typeof body.token !== 'string'
  ) {
    throw new Error('The server returned an invalid CSRF token.')
  }
  return body.token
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
    const method = options.method ?? 'GET'
    if (options.body !== undefined) {
      headers.set('Content-Type', 'application/json')
    }
    if (method !== 'GET') {
      headers.set('X-CSRF-TOKEN', await getCsrfToken())
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
      credentials: 'include',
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
}

export interface OrderRequestItem {
  productId?: string
  customBurgerName?: string
  customIngredientIds?: string[]
  quantity: number
}

export interface OrderRequest {
  items: OrderRequestItem[]
}

export interface OrderResponse {
  orderId: string
}

export interface BackendOrder {
  id: number
  customerEmail: string
  total: number
  status: string
  createdAt: string
  itemsSummary?: string
  items: Array<{
    productId: string | null
    productName: string
    quantity: number
    unitPrice: number
    ingredientsSummary: string | null
  }>
}

export interface StatusRequest {
  status: string
}

export interface CreateCustomBurgerRequest {
  name: string
  ingredientIds: string[]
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
  login: (credentials: LoginRequest): Promise<ApiResult<LoginResponse>> =>
    requestJson<LoginResponse>('/api/session/login', {
      method: 'POST',
      body: credentials,
    }),
  checkSession: (): Promise<ApiResult<LoginResponse>> =>
    requestJson<LoginResponse>('/api/session/login'),
  logout: (): Promise<ApiResult<void>> =>
    requestJson<void>('/api/session/logout', { method: 'POST' }),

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
  getMyCustomBurgers: (): Promise<ApiResult<CustomBurger[]>> =>
    requestJson<CustomBurger[]>('/api/custom-burgers/mine'),
  getAllCustomBurgers: (): Promise<ApiResult<CustomBurger[]>> =>
    requestJson<CustomBurger[]>('/api/custom-burgers'),
  approveCustomBurger: (id: string): Promise<ApiResult<CustomBurger>> =>
    requestJson<CustomBurger>(`/api/custom-burgers/${encodeURIComponent(id)}/approve`, {
      method: 'PUT',
    }),
  rejectCustomBurger: (id: string): Promise<ApiResult<CustomBurger>> =>
    requestJson<CustomBurger>(`/api/custom-burgers/${encodeURIComponent(id)}/reject`, {
      method: 'PUT',
    }),
  deleteCustomBurger: (id: string): Promise<ApiResult<void>> =>
    requestJson<void>(`/api/custom-burgers/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
  getPublishedCustomBurgers: (): Promise<ApiResult<PublishedCommunityBurger[]>> =>
    requestJson<PublishedCommunityBurger[]>(
      '/api/custom-burgers/published',
    ),
  setBurgerReaction: (
    burgerId: string,
    type: BurgerReactionType,
  ): Promise<ApiResult<PublishedCommunityBurger>> =>
    requestJson<PublishedCommunityBurger>(
      `/api/custom-burgers/${encodeURIComponent(burgerId)}/reaction`,
      { method: 'PUT', body: { type } },
    ),
  removeBurgerReaction: (
    burgerId: string,
  ): Promise<ApiResult<PublishedCommunityBurger>> =>
    requestJson<PublishedCommunityBurger>(
      `/api/custom-burgers/${encodeURIComponent(burgerId)}/reaction`,
      { method: 'DELETE' },
    ),

  // Orders
  getOrders: (): Promise<ApiResult<BackendOrder[]>> =>
    requestJson<BackendOrder[]>('/api/orders'),
  getOrder: (id: number): Promise<ApiResult<BackendOrder>> =>
    requestJson<BackendOrder>(`/api/orders/${id}`),
  createOrder: (order: OrderRequest): Promise<ApiResult<OrderResponse>> =>
    requestJson<OrderResponse>('/api/orders', { method: 'POST', body: order }),
  updateOrderStatus: (id: number, status: string): Promise<ApiResult<BackendOrder>> =>
    requestJson<BackendOrder>(`/api/orders/${id}/status`, {
      method: 'PUT',
      body: { status },
    }),
}
