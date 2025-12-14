import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@relab/editor/dist/index.css': path.resolve(__dirname, '../../dist/index.css'),
            '@relab/editor': path.resolve(__dirname, '../../src/index.ts'),
        },
    },
})
