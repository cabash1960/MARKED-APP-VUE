<script setup lang="ts">
import type { CSSProperties } from 'vue'
import { computed } from 'vue'

interface BorderStyleProps {
  class?: string
  style?: CSSProperties
}

const props = withDefaults(defineProps<BorderStyleProps>(), {
  class: '',
  style: () => ({}),
})

const borderStyle = computed(() => ({
  boxShadow: '0 0 10px rgba(0,0,0,0.2)',
  backgroundColor: '#ffffff',
  ...props.style,
}))
</script>

<template>
  <div :style="borderStyle" :class="['rounded-xl', props.class]">
    <slot />
  </div>
</template>
