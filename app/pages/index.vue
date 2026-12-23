<script setup lang="ts">
import type { ProductListResponse } from '../types/product'
import ProductCard from '../components/catalog/ProductCard.vue'

const config = useRuntimeConfig()
const { data } = await useFetch<ProductListResponse>('/products', {
  baseURL: config.public.apiBase,
  query: {
    page: 1,
    limit: 20,
  },
})
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 flex flex-col gap-10">
    <div class="grid grid-cols-5 gap-6">
      <ProductCard v-for="item in data?.items" :key="item.id" :product="item" />
    </div>
  </div>
</template>

<style scoped>

</style>
