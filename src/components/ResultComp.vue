<template>
  <RootErrorFallback>
    <BorderStyle class="flex flex-col overflow-y-auto whitespace-pre-wrap lg:p-8 p-4 gap-2">
      <Label
        for="message"
        class="lg:text-lg text-md flex lg:justify-between flex-wrap item-center font-semibold mb-4"
      >
        <p class="px-4 py-2 lg:text-3xl text-1xl">Live Preview</p>
        <CopyButton :html-content="markdownContent" />
      </Label>

      <BorderStyle
        class="w-full p-6 break-words prose prose-lg whitespace-pre-wrap overflow-auto max-w-none"
      >
        <div ref="markdownContent">
          <StreamMarkdown :content="editor.text" />
        </div>
      </BorderStyle>
    </BorderStyle>
  </RootErrorFallback>
</template>

<script setup lang="ts">
import { useTemplateRef } from 'vue'
import RootErrorFallback from './RootErrorFallback.vue'
import BorderStyle from './BorderStyle.vue'
import { Label } from '@/components/ui/label'
import CopyButton from '@/components/CopyButton.vue'
import { StreamMarkdown } from 'streamdown-vue'
import { useEditorStore } from '@/stores/editor'

const editor = useEditorStore()
// The string must match the ref attribute in template
const markdownContent = useTemplateRef<HTMLDivElement>('markdownContent')
</script>
