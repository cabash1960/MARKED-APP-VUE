// stores/editor.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

type ActiveTab = 'previewtab' | 'lefttab' | 'righttab'

interface FileDoc {
  id: string
  title: string
}

export const useEditorStore = defineStore(
  'editor',
  () => {
    const isActive = ref<ActiveTab>('previewtab')
    const text = ref<string>(localStorage.getItem('markdownContent') || '')

    const fileName = ref('')
    const isSaving = ref(false)
    const isLoadingFile = ref(false)
    const selectedFileId = ref('')
    const customPosts = ref<FileDoc[]>([])
    const sampleFiles = ref<FileDoc[]>([
      { id: 'sample-1', title: 'Getting Started with Markdown' },
      { id: 'sample-2', title: 'Markdown Cheat Sheet' },
      { id: 'sample-3', title: 'Advanced Formatting' },
    ])

    const fileCount = computed(() => customPosts.value.length + sampleFiles.value.length)

    function setIsActive(tab: ActiveTab) {
      isActive.value = tab
    }

    function setText(content: string) {
      text.value = content
      localStorage.setItem('markdownContent', content)
    }

    async function saveMarkdown() {
      if (!text.value?.trim()) {
        console.warn('Cannot save empty content')
        return
      }

      if (!fileName.value.trim()) {
        console.warn('Please enter a file name')
        return
      }

      isSaving.value = true

      try {
        const newFile: FileDoc = {
          id: `custom-${Date.now()}`,
          title: fileName.value.endsWith('.md') ? fileName.value : `${fileName.value}.md`,
        }

        localStorage.setItem(`file:${newFile.id}`, text.value)

        customPosts.value.unshift(newFile)

        localStorage.setItem('custom-posts-list', JSON.stringify(customPosts.value))

        fileName.value = ''

        console.log('✅ File saved successfully:', newFile.title)
      } catch (error) {
        console.error('❌ Save failed:', error)
      } finally {
        isSaving.value = false
      }
    }

    async function loadMarkdown(fileId: string) {
      if (!fileId) return

      isLoadingFile.value = true
      selectedFileId.value = fileId

      try {
        const content = localStorage.getItem(`file:${fileId}`)

        if (content) {
          setText(content)
          console.log('✅ File loaded successfully')
        } else {
          const sampleContent = getSampleContent(fileId)
          if (sampleContent) {
            setText(sampleContent)
            console.log('✅ Sample file loaded')
          }
        }
      } catch (error) {
        console.error('❌ Load failed:', error)
      } finally {
        isLoadingFile.value = false
      }
    }

    function loadCustomPosts() {
      try {
        const saved = localStorage.getItem('custom-posts-list')
        if (saved) {
          customPosts.value = JSON.parse(saved)
          console.log(`📁 Loaded ${customPosts.value.length} custom files`)
        }
      } catch (error) {
        console.error('Failed to load custom posts:', error)
        customPosts.value = []
      }
    }

    function deleteFile(fileId: string) {
      try {
        localStorage.removeItem(`file:${fileId}`)

        customPosts.value = customPosts.value.filter((post) => post.id !== fileId)

        localStorage.setItem('custom-posts-list', JSON.stringify(customPosts.value))

        if (selectedFileId.value === fileId) {
          selectedFileId.value = ''
        }

        console.log('✅ File deleted successfully')
      } catch (error) {
        console.error('❌ Delete failed:', error)
      }
    }

    function getSampleContent(fileId: string): string | null {
      const samples: Record<string, string> = {
        'sample-1': `# Getting Started with Markdown

Welcome to Markdown! 📝

## What is Markdown?

Markdown is a lightweight markup language for creating formatted text.

## Basic Syntax

### Headers
Use \`#\` for headers. More \`#\` = smaller header.

### Emphasis
- *italic* or _italic_
- **bold** or __bold__
- ***bold italic***

### Lists
Unordered:
- Item 1
- Item 2
- Item 3

Ordered:
1. First
2. Second
3. Third

### Links & Images
[Link text](https://example.com)
![Alt text](image-url.jpg)

### Code
Inline \`code\` or:

\`\`\`javascript
function hello() {
  console.log('Hello World!');
}
\`\`\`

Happy writing! 🚀`,

        'sample-2': `# Markdown Cheat Sheet

## Text Formatting
- *Italic*
- **Bold**
- ***Bold Italic***
- ~~Strikethrough~~

## Links
[Link](https://example.com)

## Images
![Alt](https://via.placeholder.com/150)

## Code
\`inline code\`

\`\`\`python
print("Hello World!")
\`\`\`

## Tables
| Header 1 | Header 2 |
|----------|----------|
| Cell 1   | Cell 2   |

## Blockquotes
> This is a quote

## Horizontal Rule
---

## Task Lists
- [x] Completed
- [ ] Incomplete`,

        'sample-3': `# Advanced Markdown

## Complex Tables
| Left | Center | Right |
|:-----|:------:|------:|
| L1   | C1     | R1    |
| L2   | C2     | R2    |

## Nested Lists
1. First level
   - Second level
     - Third level

## Code with Syntax Highlighting
\`\`\`typescript
interface User {
  id: number;
  name: string;
}

const user: User = {
  id: 1,
  name: "John"
};
\`\`\`

## Footnotes
Here's text with a footnote[^1].

[^1]: This is the footnote.

## Math (if supported)
$E = mc^2$

## Emojis
:rocket: :star: :heart:`,
      }

      return samples[fileId] || null
    }

    function clearEditor() {
      setText('')
      selectedFileId.value = ''
    }

    loadCustomPosts()

    return {
      isActive,
      setIsActive,
      text,
      setText,

      fileName,
      isSaving,
      isLoadingFile,
      selectedFileId,
      customPosts,
      sampleFiles,
      fileCount,
      saveMarkdown,
      loadMarkdown,
      loadCustomPosts,
      deleteFile,
      clearEditor,
    }
  },

  {
    persist: true,
  },
)
