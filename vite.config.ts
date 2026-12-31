import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [react()],
    // Relative assets work both at the GitHub Pages project path and locally.
    base: './',
    build: {
        outDir: 'dist'
    }
});
