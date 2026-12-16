// 저장(북마크)과 토스트 알림을 앱 전체에서 같이 쓰기 위한 곳이에요.
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { NewsCard } from '../data/types'

export const SAVE_LIMIT = 50
const STORAGE_KEY = 'smalltalk-today:saved'

export interface SavedItem {
  card: NewsCard
  savedAt: number
}

type ToastKind = 'success' | 'error'
interface Toast {
  id: number
  kind: ToastKind
  message: string
}

interface StoreValue {
  saved: SavedItem[]
  isSaved: (id: string) => boolean
  /** 저장/해제. 한도를 넘으면 'limit'을 돌려줘요. */
  toggleSave: (card: NewsCard) => 'saved' | 'removed' | 'limit'
  saveReplacingOldest: (card: NewsCard) => void
  clearSaved: () => void
  toast: Toast | null
  showToast: (message: string, kind?: ToastKind) => void
  hideToast: () => void
}

const StoreContext = createContext<StoreValue | null>(null)

function loadSaved(): SavedItem[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
  } catch {
    return []
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<SavedItem[]>(loadSaved)
  const [toast, setToast] = useState<Toast | null>(null)
  const timer = useRef<number | undefined>(undefined)

  // 저장 목록이 바뀔 때마다 브라우저(localStorage)에 기록해요 → 새로고침해도 유지
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  }, [saved])

  const isSaved = useCallback((id: string) => saved.some((s) => s.card.id === id), [saved])

  const toggleSave = useCallback(
    (card: NewsCard) => {
      if (saved.some((s) => s.card.id === card.id)) {
        setSaved((prev) => prev.filter((s) => s.card.id !== card.id))
        return 'removed' as const
      }
      if (saved.length >= SAVE_LIMIT) return 'limit' as const
      setSaved((prev) => [{ card, savedAt: Date.now() }, ...prev])
      return 'saved' as const
    },
    [saved],
  )

  const saveReplacingOldest = useCallback((card: NewsCard) => {
    setSaved((prev) => {
      const oldest = prev.reduce((a, b) => (a.savedAt <= b.savedAt ? a : b))
      return [{ card, savedAt: Date.now() }, ...prev.filter((s) => s !== oldest)]
    })
  }, [])

  const clearSaved = useCallback(() => setSaved([]), [])

  const hideToast = useCallback(() => setToast(null), [])
  const showToast = useCallback((message: string, kind: ToastKind = 'success') => {
    window.clearTimeout(timer.current)
    setToast({ id: Date.now(), kind, message })
    timer.current = window.setTimeout(() => setToast(null), 2500)
  }, [])

  return (
    <StoreContext.Provider
      value={{ saved, isSaved, toggleSave, saveReplacingOldest, clearSaved, toast, showToast, hideToast }}
    >
      {children}
    </StoreContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('StoreProvider 안에서만 쓸 수 있어요')
  return ctx
}
