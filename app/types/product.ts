export interface DirectoryItem {
  slug: string
  name: string
}

export interface Product {
  id: string
  title: string
  price: number
  image: string
  oldPrice: number | null
  inStock: boolean
  brand: DirectoryItem
  category: DirectoryItem
}

export interface ProductListResponse {
  items: Product[]
  total: number
  page: number
  totalPages: number
}
