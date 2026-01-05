<script setup lang="ts">

interface ButtonProps {
  type?: 'button' | 'submit' | 'reset'
  class?: string
}

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'button',
  class: '',
})
</script>

<template>
  <button
    :type="props.type"
    :class="[
      props.class,
      'hover:shadow-lg hover:cursor-pointer hover:scale-105',
      'lg:px-6 lg:py-4 px-4 py-2',
      'rounded-xl transition-all duration-300 ease-in-out',
    ]"
  >
    <slot />
  </button>
</template>
