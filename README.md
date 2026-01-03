# Marked - In-Browser Markdown Editor

## Project Description

**Marked** is a modern, lightweight Markdown editor built with React and Vite. It provides a seamless in-browser editing experience with real-time preview, syntax highlighting, file import/export, and local persistence. The editor is optimized for productivity, accessibility, and responsive use across devices.

### Features

- Real-time Markdown preview while typing
- Import `.md` and `.txt` files
- Export/download Markdown documents
- Automatic saving using LocalStorage
- Multiple view modes: editor-only, preview-only, or split view
- Syntax highlighting for code blocks (Highlight.js)
- Copy-to-clipboard functionality
- Error boundaries for stable rendering
- Responsive and accessible design

---

## View Modes

Marked offers three flexible viewing modes:

### 📝 Editor Only Mode

Perfect for focused writing without distractions. Use this mode when you want to concentrate purely on writing markdown content.

### 👁️ Preview Only Mode

Ideal for reviewing and reading your rendered markdown. Great for presentations or when you want to see the final output in full width.

### 🔄 Split View Mode (Default)

## The classic side-by-side experience with editor on the left and live preview on the right. Perfect for real-time editing with immediate visual feedback.

## Installation and Setup

### Prerequisites

- [Bun](https://bun.sh/) (latest version recommended)

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/markdown-app.git
   cd markdown-app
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

- React 19.1.1
- Vite 7.1.7
- React Router DOM 7.9.3
- Tailwind CSS 4.1.13 with Typography plugin
- Radix UI for accessible UI primitives
- Lucide React for icons

### Markdown Parsing

The parsing pipeline uses the [unified ecosystem] for extensibility:

1. **react-markdown** – Converts Markdown to React components
2. **remark-gfm** – Adds GitHub Flavored Markdown features (tables, task lists, strikethrough)
3. **rehype-highlight** – Applies syntax highlighting to code blocks
4. **highlight.js** – Provides language-specific highlighting styles

**Design Rationale**:

- Separation of concerns (each library handles one task)
- Efficient and lightweight processing
- Extensible with additional remark/rehype plugins

### Component Architecture

```
App
├── NavBar (file operations, view controls)
├── MarkDownPage (layout orchestration)
│   ├── UserInput (editor)
│   └── Result (preview)
└── LocalStorage (persistence handler)
```

### Error Handling

- Error boundaries at both page and component level
- User-friendly error messages
- Prevention of cascade failures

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

## Known Issues and Limitations

- LocalStorage persistence only (no cloud sync)
- Import file size limited to 1MB
- No full undo/redo history (limited to browser Ctrl+Z)
- "Save" button currently non-functional
- No support for multiple documents or tabs
- No collaborative editing features

---

## Future Improvements Planned

### High Priority

- Cloud persistence with authentication
- Multi-document/tab support
- Enhanced editor tools (undo/redo, shortcuts, line numbers)
- Image upload and preview support

### Medium Priority

- Export options: PDF, HTML
- Theme support: dark mode and custom styles
- Toolbar with common Markdown formatting buttons

### Low Priority

- Real-time collaborative editing
- Advanced features: math equations (KaTeX), diagrams (Mermaid)
- Performance improvements for large documents (lazy loading, virtual scroll)

---
