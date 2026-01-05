<template>
  <section class="bg-gray-100 min-h-screen flex items-center justify-center">
    <main class="flex flex-col gap-6" role="alert" aria-live="assertive">
      <header>
        <h2 class="text-center text-4xl font-semibold">404 - Page Not Found</h2>
      </header>
      <p class="text-center text-3xl text-gray-600 mb-2">
        The page you are looking for does not exist.
      </p>
      <Button class="text-center text-red-500" type="button" @click="navigateHome">
        Go to Home
      </Button>
    </main>
  </section>
</template>

<script lang="ts" setup>
import { useRouter } from 'vue-router'
import Button from './Button.vue'

const router = useRouter()

const navigateHome = () => {
  router.push('/preview')
}
</script>

<style lang="scss" scoped></style>
