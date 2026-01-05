<template>
  <RootErrorFallback>
    <BorderStyle>
      <div class="grid w-full gap-3 p-8">
        <Label for="message" class="lg:text-3xl text-md py-4 font-semibold">
          Markdown Editor
        </Label>
        <Label for="message" class="text-sm lg:text-md mb-3 font-thin text-gray-500">
          Type or paste your file
        </Label>
        <Textarea
          ref="textHeight"
          v-model="editor.text"
          class="w-full lg:text-lg text-sm overflow-y-auto rounded-xl whitespace-pre-wrap"
          id="message"
          placeholder="*paste your markdown file*"
          @input="handleInput"
        />
      </div>
    </BorderStyle>
  </RootErrorFallback>
</template>

<script lang="ts" setup>
import RootErrorFallback from './RootErrorFallback.vue'
import BorderStyle from './BorderStyle.vue'
import { Label } from '../components/ui/label'
import { Textarea } from '../components/ui/textarea'
import { useEditorStore } from '@/stores/editor'
import { useTemplateRef, onMounted, watch, nextTick } from 'vue'

const editor = useEditorStore()
const textHeight = useTemplateRef<HTMLTextAreaElement>('textHeight')

function handleInput() {
  const target = textHeight.value

  if (!target?.style) {
    return
  }

  target.style.height = 'auto'
  target.style.height = target.scrollHeight + 'px'
}

onMounted(() => {
  // Just load the text, don't resize
  const storedText = localStorage.getItem('markdownContent')
  if (storedText !== null) {
    editor.text = storedText
  }
  // DON'T call handleInput() here
})

watch(
  () => editor.text,
  async (newText) => {
    if (newText !== undefined && newText !== null) {
      localStorage.setItem('markdownContent', newText)

      // Only resize when user is actively editing
      await nextTick()
      handleInput()
    }
  },
  { deep: true },
)
</script>
