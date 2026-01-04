<template>
  <RootErrorFallback>
    <section>
      <section
        v-if="editorStore.isActive === 'previewtab'"
        class="grid grid-cols-1 lg:grid-cols-2 bg-gray-200 min-h-screen lg:gap-6 gap-8 p-12 text-black"
      >
        <UserInput />
        <Result />
      </section>

      <main
        v-else-if="editorStore.isActive === 'lefttab'"
        class="grid bg-gray-200 min-h-screen gap-6 sm:gap-8 p-12 text-black"
      >
        <UserInput />
      </main>

      <main v-else class="grid bg-gray-200 min-h-screen gap-6 sm:gap-8 p-12 text-black">
        <Result />
      </main>
    </section>
  </RootErrorFallback>
</template>

<script lang="ts" setup>
import RootErrorFallback from './RootErrorFallback.vue'
import UserInput from './UserInput.vue'
import Result from './ResultComp.vue'
import { useEditorStore } from '@/stores/editor'

const editorStore = useEditorStore()
</script>
