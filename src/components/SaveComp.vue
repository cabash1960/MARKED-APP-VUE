<template>
  <div class="space-y-4">
    <!-- Save Section -->
    <div class="flex gap-2">
      <input
        v-model="editor.fileName"
        type="text"
        placeholder="File name (e.g. notes.md)"
        class="border px-3 py-2 rounded flex-1"
        :disabled="editor.isSaving"
      />
      <button
        @click="editor.saveMarkdown()"
        :disabled="editor.isSaving || !editor.text?.trim()"
        class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
      >
        {{ editor.isSaving ? 'Saving...' : 'Save' }}
      </button>
    </div>

    <!-- Load Section -->
    <div class="space-y-2">
      <select
        v-model="editor.selectedFileId"
        @change="editor.loadMarkdown(editor.selectedFileId)"
        class="border px-3 py-2 rounded w-full disabled:bg-gray-100"
        :disabled="editor.isLoadingFile"
      >
        <option value="">
          {{
            editor.isLoadingFile
              ? 'Loading...'
              : `-- Select a file to load (${editor.fileCount} available) --`
          }}
        </option>

        <optgroup v-if="editor.customPosts.length > 0" label="Your Saved Files">
          <option v-for="doc in editor.customPosts" :key="doc.id" :value="doc.id">
            {{ doc.title }} ⭐
          </option>
        </optgroup>

        <optgroup label="Sample Files">
          <option v-for="doc in editor.sampleFiles.slice(0, 20)" :key="doc.id" :value="doc.id">
            {{ doc.title }}
          </option>
        </optgroup>
      </select>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useEditorStore } from '@/stores/editor'

const editor = useEditorStore()
</script>
