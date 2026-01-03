<template>
  <div
    v-if="rootError"
    class="p-4 text-center border-2 border-red-400 rounded-lg bg-red-50 max-w-lg mx-auto my-5"
  >
    <h3 class="text-red-600 mb-4 text-lg font-semibold">⚠️ Page Error</h3>
    <p class="mb-4 text-gray-600">This page encountered an error and couldn't load properly.</p>
    <details class="mb-4 text-left">
      <summary class="cursor-pointer text-gray-700 font-medium">Error Details</summary>
      <pre class="bg-gray-100 p-2 rounded overflow-auto text-sm text-red-600 mt-2">{{
        rootError
      }}</pre>
    </details>
    <button
      @click="resetError"
      class="bg-blue-600 hover:bg-blue-700 text-white rounded px-4 py-2 transition-colors"
    >
      Reload Page
    </button>
  </div>
  <slot v-else></slot>
</template>

<script lang="ts" setup>
import { onErrorCaptured, ref } from 'vue'

const rootError = ref<string | null>(null)

onErrorCaptured((err: unknown) => {
  rootError.value = err instanceof Error ? err.message : String(err)
  return false
})

function resetError() {
  rootError.value = null
}
</script>
