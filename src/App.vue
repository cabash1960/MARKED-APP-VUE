<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const routeError = ref<Error | null>(null)

onErrorCaptured((error: Error) => {
  routeError.value = error
  return false
})

function resetError() {
  routeError.value = null
  router.push('/markDownApp')
}
</script>

<template>
  <div
    v-if="routeError"
    style="
      padding: 30px;
      text-align: center;
      border: 2px solid #fca5a5;
      border-radius: 8px;
      background-color: #fef2f2;
      max-width: 500px;
      margin: 20px auto;
    "
  >
    <h3 style="color: #dc2626; margin-bottom: 15px">⚠️ Page Error</h3>
    <p style="margin-bottom: 15px; color: #6b7280">
      This page encountered an error and couldn't load properly.
    </p>
    <details style="margin-bottom: 15px; text-align: left">
      <summary style="cursor: pointer; color: #374151">Error Details</summary>
      <pre
        style="
          background: #f3f4f6;
          padding: 8px;
          border-radius: 4px;
          overflow: auto;
          font-size: 12px;
          color: #dc2626;
        "
        >{{ routeError.message }}</pre
      >
    </details>
    <button
      @click="resetError"
      style="
        background: #3b82f6;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
      "
    >
      Reload Page
    </button>
  </div>

  <router-view v-else />
</template>
