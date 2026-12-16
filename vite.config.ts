import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base: './' → 어떤 주소(예: GitHub Pages의 /저장소이름/)에 올려도 파일을 잘 찾도록 상대 경로로 빌드해요.
export default defineConfig({
  plugins: [react()],
  base: './',
})
