<script setup lang="ts">
import ContactForm from '../components/ContactForm.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
    <div class="w-full max-w-md">
      <h1 class="mb-2 text-center text-3xl font-bold text-gray-900">
        Contact Us
      </h1>
      <p class="mb-8 text-center text-gray-600">
        Send us a message and we'll get back to you soon.
      </p>
      <ContactForm />
    </div>
  </div>
</template>
