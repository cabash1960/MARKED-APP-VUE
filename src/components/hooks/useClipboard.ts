import { ref } from 'vue'

export default function useClipboard() {
  const isCopied = ref(false)

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      isCopied.value = true

      setTimeout(() => {
        isCopied.value = false
      }, 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return {
    isCopied,
    copyToClipboard,
  }
}
