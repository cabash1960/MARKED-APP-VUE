<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useEditorStore } from '@/stores/editor'

const editor = useEditorStore()

onMounted(() => {
  const storedText = localStorage.getItem('text')
  if (storedText !== null) {
    editor.setText(storedText)
  }
})

watch(
  () => editor.text,
  (newText) => {
    if (newText !== null && newText !== undefined) {
      localStorage.setItem('text', newText)
    }
  },
)
</script>

<template>
  <!-- This component is side-effect only -->
  <div class="hidden" />
</template>
