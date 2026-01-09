<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
    <div class="text-center">
      <div class="mb-4 text-6xl">✓</div>
      <h1 class="mb-2 text-3xl font-bold text-gray-900">Thank You!</h1>
      <p class="mb-8 text-gray-600">
        Your message has been sent successfully. We'll be in touch soon.
      </p>
      <RouterLink
        to="/"
        class="inline-block rounded-md bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
      >
        Back to Home
      </RouterLink>
    </div>
  </div>
</template>
