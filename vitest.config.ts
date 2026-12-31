import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    oxc: {
        jsx: {
            runtime: 'automatic',
            importSource: 'react'
        }
    },
    test: {
        environment: 'happy-dom',
        globals: true,
        setupFiles: [fileURLToPath(new URL('./vitest.setup.ts', import.meta.url))],
        include: ['src/**/*.{test,spec}.{ts,tsx}']
    }
});
