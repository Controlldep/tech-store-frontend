<script setup lang="ts">
import ProductCard from '../components/catalog/ProductCard.vue'

const productsStore = useProductStore()
await useAsyncData(() => productsStore.getProducts())
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 flex flex-col gap-10">
    <div v-if="productsStore.products.length === 0" class="text-center text-xl p-4 text-gray-500 font-semibold">
      Товаров нет в продаже
    </div>
    <div v-else class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
      <ProductCard v-for="product in productsStore.products" :key="product.id" :product="product" />
    </div>
  </div>
</template>

<style scoped>

</style>
