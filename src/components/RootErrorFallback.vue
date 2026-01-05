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
        rootError.message
      }}</pre>
      <pre
        v-if="rootError.stack"
        class="bg-gray-100 p-2 rounded overflow-auto text-xs text-gray-600 mt-2"
        >{{ rootError.stack }}</pre
      >
      <pre
        v-if="rootError.componentName"
        class="bg-gray-100 p-2 rounded overflow-auto text-xs text-blue-600 mt-2"
      >
Component: {{ rootError.componentName }}
Info: {{ rootError.info }}
      </pre>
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

interface ErrorDetails {
  message: string
  stack?: string
  componentName?: string
  info?: string
}

const rootError = ref<ErrorDetails | null>(null)

onErrorCaptured((err: unknown, instance, info) => {
  // Log to console for debugging
  console.error('=== ERROR CAPTURED BY BOUNDARY ===')
  console.error('Error:', err)
  console.error('Component:', instance?.$options.__name || instance?.$options.name)
  console.error('Info:', info)
  if (err instanceof Error) {
    console.error('Stack:', err.stack)
  }
  console.error('==================================')

  // Store error details
  rootError.value = {
    message: err instanceof Error ? err.message : String(err),
    stack: err instanceof Error ? err.stack : undefined,
    componentName: instance?.$options.__name || instance?.$options.name || 'Unknown',
    info: info,
  }

  return false // Stop propagation
})

function resetError() {
  rootError.value = null
}
</script>
