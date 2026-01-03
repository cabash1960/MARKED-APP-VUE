<script lang="ts" setup>
import AnimatedText from '@/components/AnimatedText.vue'
import Button from '@/components/Button.vue'
import { useRouter } from 'vue-router'

const router = useRouter()
function navigate() {
  router.push('/preview')
}
</script>

<template>
  <section className=" flex justify-center items-center min-h-screen bg-gray-100 ">
    <main className="flex flex-col justify-center items-center gap-3">
      <h1 className="p-4 lg:text-9xl text-5xl font-semibold " type="logo">
        Mark<span className="text-blue-500">ed</span>
      </h1>
      <AnimatedText />
      <Button @click="navigate" className="bg-blue-500 text-white py-2 px-4 rounded">
        Start Editing
      </Button>
    </main>
  </section>
</template>

<style scoped></style>
