import { defineStore } from 'pinia'
import { ref } from 'vue'

type ActiveTab = 'previewtab' | 'lefttab' | 'righttab'
export const useEditorStore = defineStore(
  'editor',
  () => {
    const isActive = ref<ActiveTab>('previewtab')
    const text = ref<string>(localStorage.getItem('markdownContent') || ' ')

    function setIsActive(tab: ActiveTab) {
      isActive.value = tab
    }

    function setText(content: string) {
      text.value = content
      localStorage.setItem('markdownContent', content)
    }

    return { isActive, setIsActive, text, setText }
  },
  {
    persist: true,
  },
)
