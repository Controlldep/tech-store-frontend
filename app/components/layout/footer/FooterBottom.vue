<script setup lang="ts">
import { PAYMENT_ICONS, SOCIAL_ICONS } from '../../../constants/navigation'
</script>

<template>
  <div class="grid gap-2 md:grid-cols-3 lg:grid-cols-3 text-center items-center pt-6 border-t border-gray-800">
    <div class="flex justify-center gap-3 items-center">
      <a
        v-for="social in SOCIAL_ICONS"
        :key="social.name"
        :href="social.href"
        rel="noopener noreferrer"
        class="hover:opacity-80 transition"
      >
        <img :src="social.src" :alt="social.name">
      </a>
    </div>

    <div class="flex justify-center gap-2">
      <img v-for="icon in PAYMENT_ICONS" :key="icon.name" :src="icon.src" :alt="icon.name">
    </div>

    <div class="text-xs text-gray-400">
      Copyright © 2020 Shop Pty. Ltd.
    </div>
  </div>
</template>
