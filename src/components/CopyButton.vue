<script setup lang="ts">
import type { Ref } from 'vue'
import useClipboard from './hooks/useClipboard'
import Button from './Button.vue'

interface CopyButtonProps {
  label?: 'Copy' | 'Copied'
  htmlContent?: Ref<HTMLDivElement | undefined> // Make optional with ?
}

const props = withDefaults(defineProps<CopyButtonProps>(), {
  label: 'Copy',
})

const { isCopied, copyToClipboard } = useClipboard()

const handleCopy = () => {
  // Check if htmlContent exists and has a value
  if (!props.htmlContent?.value) {
    console.warn('Content not available yet')
    return
  }
  copyToClipboard(props.htmlContent.value.innerHTML)
}
</script>

<template>
  <Button
    type="button"
    class="text-blue-500"
    :aria-label="`Copy content to clipboard`"
    :disabled="!htmlContent?.value"
    @click="handleCopy"
  >
    {{ isCopied ? 'Copied!' : label }}
  </Button>
</template>
