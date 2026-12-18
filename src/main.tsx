import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './index.css'
import App from './App.tsx'
import { initAll } from '@amplitude/unified'

// Amplitude: 사용자 행동 분석 (자동 기록 + 화면 녹화 포함)
// 키는 .env.local 파일에 있어요 (GitHub에는 올라가지 않아요)
const amplitudeKey = import.meta.env.VITE_AMPLITUDE_API_KEY
if (!amplitudeKey) {
  console.error('[amplitude] VITE_AMPLITUDE_API_KEY is not set — no events will be sent')
} else {
  initAll(amplitudeKey, {
    serverZone: 'US',
    analytics: { autocapture: true },
    sessionReplay: { sampleRate: 1 }, // 1 = 방문자 100% 녹화. 사용자가 많아지면 0.1(10%) 등으로 낮춰요.
  })
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
