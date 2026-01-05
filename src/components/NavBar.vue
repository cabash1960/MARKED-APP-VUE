<template>
  <nav
    class="lg:flex lg:justify-around grid grid-cols-1 gap-4 items-center px-8 py-4 bg-blue-50/20 text-gray-900"
    aria-label="Main Navigation"
  >
    <div class="flex items-center justify-between">
      <BorderStyle>
        <Button
          @click="router.push('/')"
          class="p-4 text-lg font-semibold cursor-pointer"
          type="button"
          aria-label="Reload Home"
        >
          Mark<span class="text-blue-500">ed</span>
        </Button>
      </BorderStyle>

      <!-- Mobile Menu -->
      <div class="lg:hidden">
        <DropdownMenu v-model:open="isOpen">
          <DropdownMenuTrigger as-child>
            <Button aria-label="Toggle Menu">
              <X v-if="isOpen" />
              <Menu v-else />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="bottom" class="w-48">
            <DropdownMenuItem>
              <Button
                class="flex items-center gap-3"
                type="button"
                aria-label="Upload File"
                @click="triggerFileInput"
              >
                <img :style="iconStyle" src="/upload.svg" alt="Upload" />
                <span class="text-slate-900">Import</span>
              </Button>
              <input
                ref="fileInputRef"
                type="file"
                accept=".md,.txt,.jpg,.png"
                @change="handleFileUpload"
                style="display: none"
              />
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Button
                type="button"
                class="flex items-center gap-4"
                aria-label="Save file to cloud"
                @click="handleUpdate"
              >
                <img :style="iconStyle" src="/save.svg" alt="Save" />
                <span class="text-slate-900">Save</span>
              </Button>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Button
                type="button"
                @click="handleSaveFile"
                class="flex items-center gap-4"
                aria-label="Download file"
              >
                <img :style="iconStyle" src="/download.svg" alt="Download" />
                <span class="text-slate-900">Download</span>
              </Button>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>

    <!-- Mobile View Buttons -->
    <BorderStyle class="flex lg:hidden justify-between items-center gap-8">
      <Button @click="isActive = 'lefttab'" type="button" aria-label="Show Left Tab">
        <img :style="iconStyle" src="/lefttab.svg" alt="Left Tab" />
      </Button>
      <Button @click="isActive = 'previewtab'" type="button" aria-label="Show Preview">
        <img :style="iconStyle" src="/eyetab.svg" alt="Eye Tab" />
      </Button>
      <Button @click="isActive = 'righttab'" type="button" aria-label="Show Right Tab">
        <img :style="iconStyle" src="/righttab.svg" alt="Right Tab" />
      </Button>
    </BorderStyle>

    <!-- Desktop Menu -->
    <div class="lg:flex hidden justify-between items-center gap-9">
      <BorderStyle class="flex items-center gap-8">
        <Button @click="isActive = 'lefttab'" type="button" aria-label="Show Left Tab">
          <img :style="iconStyle" src="/lefttab.svg" alt="Left Tab" />
        </Button>
        <Button @click="isActive = 'previewtab'" type="button" aria-label="Show Preview">
          <img :style="iconStyle" src="/eyetab.svg" alt="Eye Tab" />
        </Button>
        <Button @click="isActive = 'righttab'" type="button" aria-label="Show Right Tab">
          <img :style="iconStyle" src="/righttab.svg" alt="Right Tab" />
        </Button>
      </BorderStyle>

      <Button
        class="flex items-center gap-3 bg-blue-500"
        type="button"
        aria-label="Upload File"
        @click="triggerFileInput"
      >
        <img :style="iconStyle" src="/upload.svg" alt="Upload" />
        <span class="text-white">Import</span>
      </Button>
      <input
        ref="fileInputRef"
        type="file"
        accept=".md,.txt,.jpg,.png"
        @change="handleFileUpload"
        style="display: none"
      />

      <BorderStyle class="flex items-center gap-4">
        <Button
          type="button"
          class="flex items-center gap-4"
          aria-label="Save file to cloud"
          @click="handleUpdate"
        >
          <img :style="iconStyle" src="/save.svg" alt="Save" />
          <span class="text-slate-900">Save</span>
        </Button>

        <Button
          type="button"
          @click="handleSaveFile"
          class="flex items-center gap-4"
          aria-label="Download file"
        >
          <img :style="iconStyle" src="/download.svg" alt="download" />
          <span class="text-slate-900">Download</span>
        </Button>

        <Button type="button" class="flex items-center gap-4" aria-label="View Features">
          <RouterLink to="/preview/features">
            <span class="text-slate-900">Features</span>
          </RouterLink>
        </Button>
      </BorderStyle>
    </div>

    <!-- Save Modal -->
    <div
      v-if="update"
      class="fixed top-1/2 left-1/2 transform -translate-x-1/2 bg-gray-200 rounded-2xl -translate-y-1/2 z-50 w-full max-w-2xl p-10"
    >
      <X @click="handleUpdate" aria-label="Close save to cloud dialog" class="cursor-pointer" />
      <MarkdownManager class="bg-white rounded-lg shadow-2xl" />
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import BorderStyle from './BorderStyle.vue'
import Button from './Button.vue'
import MarkdownManager from './MarkdownManager.vue'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useEditorStore } from '@/stores/editor'

interface Props {
  isActive: string
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:isActive': [value: string]
}>()

const router = useRouter()
const editor = useEditorStore()

// Local state
const isOpen = ref(false)
const update = ref(false)
const fileInputRef = ref<HTMLInputElement | null>(null)

// Computed
const iconStyle = computed(() => ({
  width: '24px',
  height: '24px',
}))

// Two-way binding for isActive
const isActive = computed({
  get: () => props.isActive,
  set: (value: string) => emit('update:isActive', value),
})

// Methods
const handleUpdate = () => {
  update.value = !update.value
}

const handleSaveFile = () => {
  if (!editor.text) {
    alert('Nothing to save!')
    return
  }

  const blob = new Blob([editor.text], { type: 'text/markdown' })
  const url = URL.createObjectURL(blob)

  const a = document.createElement('a')
  a.href = url
  a.download = 'document.md'
  document.body.appendChild(a)
  a.click()

  // Clean up
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

const triggerFileInput = () => {
  fileInputRef.value?.click()
}

const handleFileUpload = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  if (!file.name.endsWith('.txt') && !file.name.endsWith('.md')) {
    alert('Only .txt and .md files are allowed.')
    return
  }

  if (file.size === 0) {
    alert('The file is empty.')
    return
  }

  if (file.size > 1024 * 1024) {
    alert('File too large. Please upload files under 1MB.')
    return
  }

  const reader = new FileReader()
  reader.onload = (e: ProgressEvent<FileReader>) => {
    const result = e.target?.result

    if (typeof result === 'string') {
      editor.text = result
    }
  }
  reader.readAsText(file, 'UTF-8')

  // Reset input so same file can be uploaded again
  target.value = ''
}
</script>
