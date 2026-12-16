// 화면 위에 뜨는 것들: 토스트, 확인 팝업, 아래에서 올라오는 시트
import { useEffect, type ReactNode } from 'react'
import { useStore } from '../lib/store'
import { CheckCircle, CloseIcon, ErrorCircle } from './Icons'

export function Toast() {
  const { toast, hideToast } = useStore()
  if (!toast) return null
  return (
    <div className="toast" role="status" key={toast.id}>
      {toast.kind === 'success' ? <CheckCircle /> : <ErrorCircle />}
      <span className="toast__msg">{toast.message}</span>
      <button className="icon-btn toast__close" onClick={hideToast} aria-label="닫기">
        <CloseIcon />
      </button>
    </div>
  )
}

/** Esc 키로 닫고, 뒤 화면 스크롤을 막아요 */
function useModal(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])
}

export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onClose,
}: {
  title: string
  message: string
  confirmLabel: string
  onConfirm: () => void
  onClose: () => void
}) {
  useModal(onClose)
  return (
    <div className="dim" onClick={onClose}>
      <div className="dialog" role="alertdialog" aria-modal onClick={(e) => e.stopPropagation()}>
        <h2 className="dialog__title">{title}</h2>
        <p className="dialog__msg">{message}</p>
        <div className="dialog__actions">
          <button className="btn-outline" onClick={onClose}>
            취소
          </button>
          <button className="btn-primary" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

/** 모바일에서는 아래에서 올라오고, 넓은 화면에서는 가운데 팝업으로 보여요 */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useModal(onClose)
  return (
    <div className="dim dim--sheet" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="sheet__handle" />
        <div className="sheet__head">
          <h2>{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="닫기">
            <CloseIcon size={24} />
          </button>
        </div>
        <div className="sheet__body">{children}</div>
      </div>
    </div>
  )
}
