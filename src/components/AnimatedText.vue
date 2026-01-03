<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import '../index.css'

const fontSize = ref('1rem')

function handleResize() {
  if (window.innerWidth > 500) {
    fontSize.value = '1.75rem'
  } else {
    fontSize.value = '1rem'
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <p class="cursor typewriter-animation text-slate-600" :style="{ fontSize }">
    In-browser Markdown editor
  </p>
</template>

<style scoped></style>
