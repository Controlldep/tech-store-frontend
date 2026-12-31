<script setup lang="ts">
import type { Product } from '../../../shared/types/product'

defineProps<{ product: Product }>()
</script>

<template>
  <div class="@container group relative flex flex-col p-4 cursor-pointer hover:shadow-xl transition">
    <div class="flex items-center gap-1.5 text-xs text-green-600">
      <img src="/icons/product/in-stock.svg" alt="Instock">
      {{ product.inStock ? "inStock" : "check availability" }}
    </div>
    <div class="flex justify-end gap-1.5 lg:opacity-0 lg:group-hover:opacity-100">
      <button
        type="button"
        class="size-7 rounded-full border border-gray-300 hover:scale-110 transition bg-white flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition cursor-pointer group/icon"
      >
        <img src="/icons/product/heart.svg" alt="favorite">
      </button>
      <button
        type="button"
        class="size-7 rounded-full border border-gray-300 hover:scale-110 transition bg-white flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition cursor-pointer group/icon"
      >
        <img src="/icons/product/compare.svg" alt="compare">
      </button>
    </div>
    <div class="h-36 @xs:h-42 w-full flex items-center justify-center my-2 overflow-hidden">
      <img
        :src="product.image"
        :alt="product.title"
        class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
      >
    </div>
    <div class="text-sm line-clamp-3 hover:text-blue-600">
      {{ product.title }}
    </div>
    <div class="mt-auto pt-3 text-lg @xs:text-2xl font-semibold">
      {{ product.price }} ₽
    </div>
    <button
      type="button"
      class="self-center mt-3 py-1.5 px-6 hover:scale-110 transition flex items-center justify-center gap-2 rounded-full border-2 border-blue-600 text-blue-600 text-xs font-semibold hover:bg-blue-600 hover:text-white transition cursor-pointer lg:opacity-0 lg:group-hover:opacity-100"
    >
      <img src="/icons/navbar/cart.svg" alt="cart" class="size-4">
      <span>Add To Cart</span>
    </button>
  </div>
</template>

<style scoped>

</style>
