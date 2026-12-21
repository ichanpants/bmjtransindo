import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH='/bmjtransindo/' dipakai saat preview di github.io; default '/' untuk domain sendiri.
export default defineConfig({ base: process.env.BASE_PATH || '/', plugins: [react()] })
