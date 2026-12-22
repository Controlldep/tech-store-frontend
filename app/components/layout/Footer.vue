<script setup lang="ts">
import FooterBottom from './footer/FooterBottom.vue'
import FooterLinks from './footer/FooterLinks.vue'
import FooterNewsletter from './footer/FooterNewsletter.vue'
</script>

<template>
  <div class="w-full bg-black text-white pt-14 pb-5">
    <div class="max-w-7xl mx-auto px-4 flex flex-col gap-10">
      <FooterNewsletter />
      <FooterLinks />
      <FooterBottom />
    </div>
  </div>
</template>
