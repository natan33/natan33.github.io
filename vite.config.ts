import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Repo natan33.github.io publica na raiz: base '/'.
// Se o repositório tiver outro nome (ex.: portfolio), use base: '/portfolio/'.
export default defineConfig({ plugins: [vue()], base: '/' })
