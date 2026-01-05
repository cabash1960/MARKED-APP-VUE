# Marked - In-Browser Markdown Editor

## Project Description

**Marked** is a modern, lightweight Markdown editor built with Vue 3 and Vite. It provides a seamless in-browser editing experience with real-time preview, syntax highlighting, file import/export, and local persistence. The editor is optimized for productivity, accessibility, and responsive use across devices.

### Features

- Real-time Markdown preview while typing
- Import `.md` and `.txt` files
- Export/download Markdown documents
- Automatic saving using LocalStorage
- Multiple view modes: editor-only, preview-only, or split view
- Syntax highlighting for code blocks (Streamdown)
- Copy-to-clipboard functionality for rendered HTML
- Error boundaries for stable rendering
- Responsive and accessible design
- Auto-resizing textarea that grows with content

---

## View Modes

Marked offers three flexible viewing modes:

### 📝 Editor Only Mode

Perfect for focused writing without distractions. Use this mode when you want to concentrate purely on writing markdown content.

### 👁️ Preview Only Mode

Ideal for reviewing and reading your rendered markdown. Great for presentations or when you want to see the final output in full width.

### 🔄 Split View Mode (Default)

The classic side-by-side experience with editor on the left and live preview on the right. Perfect for real-time editing with immediate visual feedback.

---

## Installation and Setup

### Prerequisites

- [Bun](https://bun.sh/) (latest version recommended)
- Node.js 18+ (for compatibility)

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/marked-app-vue.git
   cd marked-app-vue
   ```

2. Install dependencies:

   ```bash
   bun install
   ```

3. Start the development server:

   ```bash
   bun run dev
   ```

4. Open your browser and go to:

   ```
   http://localhost:5173
   ```

---

## Available Scripts and Commands

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `bun run dev`     | Start development server with hot reload |
| `bun run build`   | Generate optimized production build      |
| `bun run preview` | Preview the production build locally     |
| `bun run lint`    | Run ESLint to check code quality         |

---

## Technology Stack and Architecture Decisions

### Core Technologies

- **Vue 3.5.26** with Composition API (`<script setup>`)
- **TypeScript 5.9.3** for type safety
- **Vite 7.3.0** for fast development and optimized builds
- **Vue Router 4.6.4** for navigation
- **Pinia 3.0.4** with persistence plugin for state management
- **Tailwind CSS 4.0.0** with Typography plugin for styling
- **Radix Vue** for accessible UI primitives
- **Lucide Vue Next** for icons

### Markdown Parsing

The app uses **Streamdown** for markdown rendering:

- **streamdown-vue** – Vue wrapper for Streamdown
- Built-in support for GitHub Flavored Markdown
- Automatic syntax highlighting
- Lightweight and performant
- Seamless integration with Vue's reactivity system

**Design Rationale**:

- Modern, Vue-native markdown rendering
- Excellent performance with reactive updates
- Cleaner API compared to traditional remark/rehype pipelines
- Better integration with Tailwind's Typography plugin

### State Management

**Pinia Store Architecture**:

```typescript
// stores/editor.ts
export const useEditorStore = defineStore('editor', {
  state: () => ({
    text: '',
  }),
  persist: true, // Automatic LocalStorage persistence
})
```

- Central store for editor content
- Automatic persistence using `pinia-plugin-persistedstate`
- Type-safe with TypeScript
- Reactive updates across all components

### Component Architecture

```
App
├── NavBar (file operations, view controls)
├── MarkDownPage (layout orchestration)
│   ├── UserInput (editor with auto-resize)
│   └── ResultComp (preview with StreamMarkdown)
│       └── CopyButton (copy rendered HTML)
└── RootErrorFallback (error boundary)
```

### Key Components

#### UserInput.vue

- Auto-resizing textarea using `useTemplateRef`
- Automatic LocalStorage sync via Pinia watch
- Responsive design with Tailwind

#### ResultComp.vue

- Real-time preview using Streamdown
- Copy-to-clipboard for rendered HTML
- Prose styling with Tailwind Typography

#### CopyButton.vue

- Custom composable (`useClipboard`) for clipboard operations
- Visual feedback (Copy → Copied!)
- Accessible button component

### Error Handling

- Custom `RootErrorFallback` component with `onErrorCaptured`
- User-friendly error messages with details
- Reload functionality for error recovery
- Prevention of cascade failures

---

## Project Structure

```
marked-app-vue/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn-vue components
│   │   ├── UserInput.vue    # Markdown editor
│   │   ├── ResultComp.vue   # Preview panel
│   │   ├── CopyButton.vue   # Clipboard functionality
│   │   ├── BorderStyle.vue  # Reusable border container
│   │   └── RootErrorFallback.vue
│   ├── pages/
│   │   ├── MarkDown.vue     # Main editor page
│   │   └── PreviewPage.vue  # Preview-only mode
│   ├── stores/
│   │   └── editor.ts        # Pinia store
│   ├── router/
│   │   └── index.ts         # Vue Router config
│   ├── index.css            # Tailwind imports
│   ├── App.vue
│   └── main.ts
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

---

## API Documentation and Usage (Optional Bonus)

Currently, **Marked** is a fully client-side application.
If API integration is added in future releases, this section will cover:

- Document saving to cloud storage
- Authentication and user profiles
- Syncing across devices

---

## Screenshots / Demos

- **Split View (Editor + Preview)**
  ![Split View Screenshot](/public/split-view.png)

- **Mobile Responsive Layout**
  ![Mobile View Screenshot](/public/mobile-view.png)

- **Syntax Highlighting Example**
  ![Code Highlight Screenshot](/public/code-highlight.png)

---

## Known Issues and Limitations

- LocalStorage persistence only (no cloud sync)
- Import file size limited to 1MB
- No full undo/redo history (limited to browser Ctrl+Z)
- No support for multiple documents or tabs
- No collaborative editing features
- Copy button copies rendered HTML (not original markdown)

---

## Future Improvements Planned

### High Priority

- Cloud persistence with authentication
- Multi-document/tab support
- Enhanced editor tools (undo/redo, shortcuts, line numbers)
- Image upload and preview support
- Download as Markdown file functionality

### Medium Priority

- Export options: PDF, HTML
- Theme support: dark mode and custom styles
- Toolbar with common Markdown formatting buttons
- Drag-and-drop file upload

### Low Priority

- Real-time collaborative editing
- Performance improvements for large documents (virtual scrolling)
- Custom markdown extensions

---

## Development Notes

### Why Vue 3 + Composition API?

- Modern, reactive framework with excellent TypeScript support
- Composition API provides better code organization and reusability
- `<script setup>` syntax reduces boilerplate
- Smaller bundle size compared to alternatives

### Why Streamdown?

- Native Vue integration with `streamdown-vue`
- Simpler API than traditional markdown parsers
- Better performance with reactive updates
- Built-in GFM and syntax highlighting support

### Why Pinia?

- Official Vue state management solution
- Excellent TypeScript support out of the box
- Simpler API than Vuex
- Persistent plugin makes LocalStorage trivial

### Why Tailwind CSS v4?

- Modern CSS-first configuration
- No separate config file needed with `@import` directives
- Better performance with new engine
- Excellent Typography plugin for prose content

---

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Acknowledgments

- [Streamdown](https://github.com/natemoo-re/streamdown) for markdown rendering
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Radix Vue](https://www.radix-vue.com/) for accessible components
- [Lucide](https://lucide.dev/) for beautiful icons
- [Vite](https://vitejs.dev/) for blazing fast development experience
