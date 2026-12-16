// 설정 화면
import { useState } from 'react'
import { AppHeader, PageTitle, Shell } from '../components/Layout'
import { ConfirmDialog } from '../components/Overlays'
import { ChevronRight } from '../components/Icons'
import { useStore } from '../lib/store'
import { useDevice } from '../lib/useMedia'

export const APP_VERSION = '1.0.0'

export default function SettingsPage() {
  const { saved, clearSaved, showToast } = useStore()
  const device = useDevice()
  const [confirm, setConfirm] = useState(false)

  return (
    <Shell>
      {device !== 'mobile' && <AppHeader />}
      <PageTitle>설정</PageTitle>
      <main className="settings">
        <section>
          <h2 className="settings__group">저장 목록</h2>
          <div className="settings__row">
            <span>저장 목록 전체 삭제</span>
            <button className="text-danger" disabled={saved.length === 0} onClick={() => setConfirm(true)}>
              전체 삭제
            </button>
          </div>
        </section>
        <hr />
        <section>
          <h2 className="settings__group">앱 정보</h2>
          <div className="settings__row">
            <span>앱 버전</span>
            <span className="muted">v{APP_VERSION}</span>
          </div>
          <button className="settings__row" onClick={() => showToast('준비 중이에요.')}>
            <span>이용약관</span>
            <ChevronRight className="muted" />
          </button>
          <button className="settings__row" onClick={() => showToast('준비 중이에요.')}>
            <span>개인정보처리 방침</span>
            <ChevronRight className="muted" />
          </button>
        </section>
      </main>

      {confirm && (
        <ConfirmDialog
          title="저장한 카드를 모두 삭제하시겠어요?"
          message="삭제한 카드는 되돌릴 수 없어요."
          confirmLabel="삭제"
          onClose={() => setConfirm(false)}
          onConfirm={() => {
            clearSaved()
            setConfirm(false)
            showToast('저장 목록을 모두 삭제했어요.')
          }}
        />
      )}
    </Shell>
  )
}
