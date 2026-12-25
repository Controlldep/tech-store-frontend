import type { Product } from '../../shared/types/product'

export const useProductStore = defineStore('products', () => {
  const products = ref<Product[]>([])

  async function getProducts() {
    const response = await $fetch<ProductListResponse>('/api/products', {
      query: {
        page: 1,
        limit: 20,
      },
    })
    products.value = response.items
    return products.value
  }

  return {
    products,
    getProducts,
  }
})
