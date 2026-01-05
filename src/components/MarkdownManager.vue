<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import SaveComp from './SaveComp.vue'

const API_URL = 'https://jsonplaceholder.typicode.com'

interface Post {
  id: number | string
  title: string
  body: string
  userId?: number
}

/* ---------------- state ---------------- */
const text = ref('')
const fileName = ref('')
const isSaving = ref(false)
const isLoadingFile = ref(false)
const selectedFileId = ref('')
const customPosts = ref<Post[]>([])
const data = ref<Post[]>([])
const error = ref<string | null>(null)
const isLoading = ref(true)

/* ---------------- helpers ---------------- */
const ensureMarkdownExtension = (name: string) => {
  if (!name || !name.trim()) return 'untitled.md'
  return name.trim().endsWith('.md') ? name.trim() : `${name.trim()}.md`
}

/* ---------------- fetch posts ---------------- */
const fetchPosts = async () => {
  try {
    const res = await fetch(`${API_URL}/posts`)
    data.value = await res.json()
  } catch (err) {
    error.value = 'Failed to fetch files'
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchPosts)

/* ---------------- normalized data ---------------- */
const normalizedData = computed(() =>
  data.value.map((post) => ({
    id: post.id.toString(),
    title: post.title,
  })),
)

const normalizedCustomPosts = computed(() =>
  customPosts.value.map((post) => ({
    id: post.id.toString(),
    title: post.title,
  })),
)

const fileCount = computed(() => normalizedData.value.length + normalizedCustomPosts.value.length)

/* ---------------- save markdown ---------------- */
const saveMarkdown = async () => {
  if (!text.value.trim()) {
    alert('Nothing to save!')
    return
  }

  isSaving.value = true

  try {
    const finalFileName = ensureMarkdownExtension(fileName.value)

    const payload = {
      title: finalFileName,
      body: text.value,
      userId: 1,
    }

    const res = await fetch(`${API_URL}/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!res.ok) throw new Error('Save failed')

    const savedDoc = await res.json()

    customPosts.value.push({
      ...savedDoc,
      id: `custom-${Date.now()}`,
      title: finalFileName,
      body: text.value,
    })

    fileName.value = ''
    selectedFileId.value = ''

    alert('✅ File saved successfully!')
  } catch (err) {
    alert('❌ Network error')
  } finally {
    isSaving.value = false
  }
}

/* ---------------- load markdown ---------------- */
const loadMarkdown = async (id: string) => {
  if (!id) {
    text.value = ''
    fileName.value = ''
    selectedFileId.value = ''
    return
  }

  isLoadingFile.value = true

  try {
    if (id.startsWith('custom-')) {
      const custom = customPosts.value.find((p) => p.id.toString() === id)
      if (custom) {
        text.value = custom.body
        fileName.value = custom.title
        selectedFileId.value = id
        return
      }
    }

    const res = await fetch(`${API_URL}/posts/${id}`)
    if (!res.ok) throw new Error('Load failed')

    const doc: Post = await res.json()

    text.value = doc.body || ''
    fileName.value = doc.title || ''
    selectedFileId.value = id
  } catch {
    alert('❌ Failed to load file')
  } finally {
    isLoadingFile.value = false
  }
}
</script>

<template>
  <p v-if="isLoading" class="text-gray-600">Loading files…</p>
  <p v-else-if="error" class="text-red-600">{{ error }}</p>

  <SaveComp
    v-else
    :text="text"
    :file-name="fileName"
    :save-markdown="saveMarkdown"
    :load-markdown="loadMarkdown"
    :is-loading-file="isLoadingFile"
    :is-saving="isSaving"
    :selected-file-id="selectedFileId"
    :file-count="fileCount"
    :custom-posts="normalizedCustomPosts"
    :data="normalizedData"
    @update:text="text = $event"
    @update:file-name="fileName = $event"
  />
</template>
