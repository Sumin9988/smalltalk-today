// 머리(헤더), 탭, 아래 내비게이션처럼 여러 화면에서 같이 쓰는 틀이에요.
import { NavLink, Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import logo from '../assets/logo.png'
import { BookmarkIcon, GearIcon, NewsIcon } from './Icons'
import { useDevice } from '../lib/useMedia'
import { Toast } from './Overlays'

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="스몰토크 투데이 홈">
      <img src={logo} alt="SMALLTALK TODAY" />
    </Link>
  )
}

/** 모바일: 로고 가운데 / 태블릿·PC: 로고 왼쪽 + 저장됨·설정 버튼 */
export function AppHeader() {
  const device = useDevice()
  if (device === 'mobile') {
    return (
      <header className="app-header app-header--center">
        <Logo />
      </header>
    )
  }
  return (
    <header className="app-header">
      <Logo />
      <nav className="header-actions">
        <Link to="/saved" className="btn-outline btn-sm">
          <BookmarkIcon size={18} filled /> 저장됨
        </Link>
        <Link to="/settings" className="btn-outline btn-sm">
          <GearIcon size={18} /> 설정
        </Link>
      </nav>
    </header>
  )
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="page-title">{children}</h1>
}

export interface TabItem {
  key: string
  label: string
}

/** 가로로 스크롤되는 탭 (랭킹 / Today Pick / 경제 …) */
export function Tabs({
  items,
  active,
  onSelect,
}: {
  items: TabItem[]
  active: string
  onSelect: (key: string) => void
}) {
  return (
    <div className="tabs" role="tablist">
      {items.map((t) => (
        <button
          key={t.key}
          role="tab"
          aria-selected={t.key === active}
          className={'tab' + (t.key === active ? ' tab--active' : '')}
          onClick={() => onSelect(t.key)}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

/** 모바일 아래쪽 내비게이션 */
export function BottomNav() {
  const cls = ({ isActive }: { isActive: boolean }) => 'bottom-nav__item' + (isActive ? ' is-active' : '')
  return (
    <nav className="bottom-nav">
      <NavLink to="/feed" className={cls}>
        <NewsIcon />
        <span>투데이 뉴스</span>
      </NavLink>
      <NavLink to="/saved" className={cls}>
        <BookmarkIcon filled />
        <span>저장</span>
      </NavLink>
      <NavLink to="/settings" className={cls}>
        <GearIcon />
        <span>설정</span>
      </NavLink>
    </nav>
  )
}

/** 모든 화면을 감싸는 틀: 내용 + (모바일이면) 아래 내비 + 토스트 */
export function Shell({ children, hideNav = false }: { children: ReactNode; hideNav?: boolean }) {
  const device = useDevice()
  const showNav = device === 'mobile' && !hideNav
  return (
    <div className={'shell' + (showNav ? ' shell--with-nav' : '')}>
      <div className="shell__inner">{children}</div>
      <Toast />
      {showNav && <BottomNav />}
    </div>
  )
}
