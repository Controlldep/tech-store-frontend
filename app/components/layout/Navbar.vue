<script setup lang="ts">
import { NAV_CATEGORIES } from '../../constants/navigation'
</script>

<template>
  <div class="w-full border-b-4 border-gray-200 bg-white">
    <div class="max-w-7xl mx-auto px-4 py-2 grid grid-cols-3 text-center items-center">
      <NuxtLink to="/" class="px-10">
        <img src="/icons/logo.svg" alt="Tech Store" class="cursor-pointer">
      </NuxtLink>

      <div class="flex justify-between text-black gap-3 font-medium text-xl capitalize">
        <NuxtLink
          v-for="link in NAV_CATEGORIES"
          :key="link.label"
          :to="link.to"
          class="hover:text-gray-600 transition cursor-pointer hover:underline"
        >
          {{ link.label }}
        </NuxtLink>
      </div>

      <div class="flex items-center justify-end gap-5 px-10">
        <button type="button" class="flex items-center">
          <img src="/icons/navbar/search.svg" alt="search" class="cursor-pointer">
        </button>
        <NuxtLink to="/cart">
          <img src="/icons/navbar/cart.svg" alt="cart" class="cursor-pointer">
        </NuxtLink>
        <NuxtLink to="/profile" class="size-7 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center">
          <img src="/icons/navbar/user.svg" alt="profile" class="cursor-pointer">
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
