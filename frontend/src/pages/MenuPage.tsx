import { useEffect, useState } from 'react'
import { ProductList } from '../components/ProductList'
import { products as initialProducts } from '../data/products'
import { api } from '../services/api'
import type { Product } from '../types/Product'

interface MenuPageProps {
  onAddToCart: (product: Product) => void
}

export function MenuPage({ onAddToCart }: MenuPageProps) {
  const [productList, setProductList] = useState<Product[]>(initialProducts)

  useEffect(() => {
    api.getProducts().then((result) => {
      if (result.ok && result.data.length > 0) {
        setProductList(result.data)
      }
    }).catch(() => {
      // Keep local fallback data until backend is available.
    })
  }, [])

  return (
    <div className="page">
      <h1 className="pageTitle">Menu</h1>
      <p className="pageSubtitle">
        Explore our lab-crafted burgers, sides, and drinks.
      </p>
      <ProductList products={productList} onAddToCart={onAddToCart} />
    </div>
  )
}
