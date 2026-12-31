<script setup lang="ts">

</script>

<template>
  <div class="flex flex-col md:flex-row md:justify-between md:items-center lg:flex-row lg:items-center lg:justify-between gap-4">
    <div>
      <h2 class="text-3xl font-medium">
        Sign Up To Our Newsletter.
      </h2>
      <div>Be the first to hear about the latest offers.</div>
    </div>
    <form class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto" @submit.prevent>
      <input
        type="email"
        placeholder="Your Email"
        class="bg-transparent border border-white rounded px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-blue-500 w-full sm:w-72 lg:w-80"
      >
      <button type="submit" class="rounded-full text-sm bg-blue-600 hover:bg-blue-700 font-medium px-6 lg:px-12 py-3.5 cursor-pointer">
        Subscribe
      </button>
    </form>
  </div>
</template>
