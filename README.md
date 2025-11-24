# Markdown Renderer

This is a simple Markdown renderer built with React and Vite.

## Features

- Renders Markdown files from the `src/assets` directory based on the URL path.
- Supports GitHub Flavored Markdown (GFM).
- Allows raw HTML in Markdown.

## How to run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to `http://localhost:3333/<markdown-file-name>` (without the `.md` extension) to see the rendered Markdown. For example, to see `test.md`, navigate to `http://localhost:3333/test`.

## How it works

The application uses the `react-markdown` library to render Markdown content. The `MarkdownPage.jsx` component dynamically imports the Markdown file based on the current URL path. If the file is found, it is rendered; otherwise, a "not found" message is displayed.
