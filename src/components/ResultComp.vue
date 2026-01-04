<template>
  <RootErrorFallback>
    <BorderStyle className="flex flex-col overflow-y-auto whitespace-pre-wrap   lg:p-8 p-4 gap-2">
      <Label
        htmlFor="message"
        className="lg:text-lg text-md flex lg:justify-between flex-wrap item-center font-semibold mb-4"
      >
        <p className="px-4 py-2 lg:text-3xl text-1xl ">Live Preview</p>
        <CopyBtn htmlContent="contentRef" />
      </Label>

      <BorderStyle
        className="w-full p-6 break-words prose prose-lg whitespace-pre-wrap overflow-auto max-w-none"
      >
        <div ref="contentRef">
          <Markdown remarkPlugins="{[remarkGfm]}" rehypePlugins="{[rehypeHighlight]}">
            {text}
          </Markdown>
        </div>
      </BorderStyle>
    </BorderStyle>
  </RootErrorFallback>
</template>

<script lang="ts" setup>
import BorderStyle from './BorderStyle.vue'
import { Label } from '@/components/ui/label'
import CopyButton from './CopyButton.vue'
import { useEditorStore } from '@/stores/editor'
import RootErrorFallback from './RootErrorFallback.vue'
import { useTemplateRef } from 'vue'

const editor = useEditorStore()
const text = editor.text

const contentRef = useTemplateRef<HTMLDivElement>('contentRef')
</script>

<style lang="scss" scoped></style>
