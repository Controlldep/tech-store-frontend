<script setup lang="ts">
import { FOOTER_COLUMNS } from '../../../constants/navigation'
</script>

<template>
  <div class="grid items-start md:grid-cols-2 lg:grid-cols-5 gap-8 text-sm">
    <div v-for="col in FOOTER_COLUMNS" :key="col.title" class="flex flex-col gap-2">
      <h2 class="text-gray-400 font-semibold mb-2">
        {{ col.title }}
      </h2>
      <NuxtLink v-for="link in col.links" :key="link.label" :to="link.to" class="hover:text-gray-300 transition">
        {{ link.label }}
      </NuxtLink>
    </div>

    <div class="flex flex-col gap-2">
      <h2 class="text-gray-400 font-semibold mb-2">
        Address
      </h2>
      <p>Address: 1234 Street Adress City Address, 1234</p>
      <p>
        Phones: <a href="tel:0012345678" class="text-blue-400 hover:underline">(00) 1234 5678</a>
      </p>
      <p>We are open: Monday-Thursday: 9:00 AM - 5:30 PM</p>
      <p>Friday: 9:00 AM - 6:00 PM</p>
      <p>Saturday: 11:00 AM - 5:00 PM</p>
      <p>
        E-mail: <a href="mailto:shop@email.com" class="text-blue-400 hover:underline">shop@email.com</a>
      </p>
    </div>
  </div>
</template>
