<script setup lang="ts">
const isMenuOpen = ref(false)
const productsStore = useProductStore()

useAsyncData('categories', () =>
  productsStore.getCategories())
</script>

<template>
  <div class="w-full border-b-4 border-gray-200 bg-white">
    <div class="max-w-7xl mx-auto px-4 py-2 lg:grid lg:grid-cols-[auto_1fr_auto] text-center flex justify-between items-center">
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="lg:hidden p-1.5 -ml-1.5 text-xl leading-none cursor-pointer"
          @click="isMenuOpen = !isMenuOpen"
        >
          {{ isMenuOpen ? '✕' : '☰' }}
        </button>
        <NuxtLink to="/" class="lg:px-10">
          <img src="/icons/logo.svg" alt="Logo" class="h-8">
        </NuxtLink>
      </div>

      <nav aria-label="Основная навигация" class="hidden lg:flex items-center justify-center text-black gap-6 xl:gap-8 font-medium text-base xl:text-lg whitespace-nowrap capitalize">
        <NuxtLink
          v-for="item in productsStore.categories"
          :key="item.slug"
          :to="`/products?category=${item.slug}`"
          class="hover:text-gray-600 transition cursor-pointer hover:underline"
        >
          {{ item.name }}
        </NuxtLink>
      </nav>

      <div class="flex items-center justify-end gap-5 lg:px-10">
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

    <div
      v-show="isMenuOpen"
      class="fixed inset-0 z-50 bg-white flex flex-col justify-between p-6 lg:hidden"
    >
      <div>
        <div class="flex items-center justify-between pb-4 border-b border-gray-200">
          <NuxtLink to="/" @click="isMenuOpen = false">
            <img src="/icons/logo.svg" alt="Logo" class="h-8">
          </NuxtLink>
          <button
            type="button"
            class="p-2 text-2xl leading-none cursor-pointer"
            @click="isMenuOpen = false"
          >
            ✕
          </button>
        </div>

        <nav aria-label="Мобильная навигация" class="mt-6 flex flex-col text-left">
          <NuxtLink
            v-for="item in productsStore.categories"
            :key="item.slug"
            :to="`/products?category=${item.slug}`"
            class="py-3.5 text-lg font-medium capitalize border-b border-gray-100 hover:text-blue-600 transition"
            @click="isMenuOpen = false"
          >
            {{ item.name }}
          </NuxtLink>
        </nav>
      </div>

      <div class="pt-4 border-t border-gray-200 text-sm text-gray-500 flex flex-col gap-1 text-left">
        <span>Mon-Thu: 9:00 AM - 5:30 PM</span>
        <span class="text-black font-medium">Call Us: (00) 1234 5678</span>
      </div>
    </div>
  </div>
</template>
