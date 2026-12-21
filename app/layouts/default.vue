<script setup lang="ts">

</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header>
      <LayoutTopBar />
      <LayoutNavbar />
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer>
      <LayoutFooter />
    </footer>
  </div>
</template>

<style scoped>

</style>
