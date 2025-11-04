import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            'echarts': path.resolve(__dirname, 'src/lib/echarts/echarts.esm.js'),
            '@': path.resolve(__dirname, './src'),
            '@components': path.resolve(__dirname, './src/components'),
            '@scripts': path.resolve(__dirname, './src/scripts'),
            '@styles': path.resolve(__dirname, './src/scss'),
            '@hooks': path.resolve(__dirname, './src/hooks'),
        }
    },
});

