import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      // The site itself, plus each article that is a page of its own.
      input: ['index.html', 'articles/introduction-to-neural-networks/index.html'],
    },
  },
})
