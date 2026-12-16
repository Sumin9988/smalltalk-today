// 주소(URL)마다 어떤 화면을 보여줄지 정하는 곳이에요.
// HashRouter: 주소에 #이 붙는 방식이라 GitHub Pages 같은 정적 호스팅에서도 새로고침이 잘 돼요.
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { StoreProvider } from './lib/store'
import FeedPage from './pages/FeedPage'
import SavedPage, { SavedDetailPage } from './pages/SavedPage'
import SettingsPage from './pages/SettingsPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <StoreProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/feed/pick" replace />} />
          <Route path="/feed" element={<Navigate to="/feed/pick" replace />} />
          <Route path="/feed/:tab" element={<FeedPage />} />
          <Route path="/saved" element={<SavedPage />} />
          <Route path="/saved/:id" element={<SavedDetailPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </HashRouter>
    </StoreProvider>
  )
}
