<script setup lang="ts">

</script>

<template>
  <div class="flex items-center justify-between  ">
    <div>
      <h2 class="text-3xl font-medium">
        Sign Up To Our Newsletter.
      </h2>
      <div>Be the first to hear about the latest offers.</div>
    </div>
    <form class="flex items-center justify-center gap-5" @submit.prevent>
      <input
        type="email"
        placeholder="Your Email"
        class="bg-transparent border rounded-l border-white rounded px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-blue-500 w-96"
      >
      <button type="submit" class="rounded-full text-sm bg-blue-600  hover:bg-blue-700 font-medium px-12 py-3.5">
        Subscribe
      </button>
    </form>
  </div>
</template>
