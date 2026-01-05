<template>
  <div
    class="w-full lg:text-md text-sm bg-blue-50/20 text-grey-600 lg:p-6 p-6 mt-auto flex justify-center items-center text-center"
  >
    © {{ year }} marked-app.netlify.app - Free Online Markdown Editor & Preview Tool
  </div>
</template>

<script lang="ts" setup>
const year = new Date().getFullYear()
</script>

<style lang="scss" scoped></style>
