// 저장됨 화면: 저장한 카드 목록 + 분야별 거르기
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AppHeader, PageTitle, Shell, Tabs } from '../components/Layout'
import { CardMeta, NewsCard, SaveButton } from '../components/NewsCard'
import { StateMessage } from '../components/Blocks'
import { ChevronRight } from '../components/Icons'
import { CATEGORIES } from '../data/news'
import { useStore } from '../lib/store'
import { useDevice } from '../lib/useMedia'
import emptyImg from '../assets/empty.png'
import NotFoundPage from './NotFoundPage'

const FILTERS = [{ key: 'all', label: '전체' }, ...CATEGORIES.map((c) => ({ key: c.id, label: c.label }))]

export default function SavedPage() {
  const { saved } = useStore()
  const navigate = useNavigate()
  const device = useDevice()
  const [filter, setFilter] = useState('all')
  const list = filter === 'all' ? saved : saved.filter((s) => s.card.category === filter)

  return (
    <Shell>
      <div className="sticky-top">
        {device !== 'mobile' && <AppHeader />}
        <PageTitle>저장됨</PageTitle>
        <Tabs items={FILTERS} active={filter} onSelect={setFilter} />
      </div>
      <main className="feed-main">
        {saved.length === 0 ? (
          <StateMessage
            image={emptyImg}
            title="아직 저장된 카드가 없어요"
            message="카드 피드를 둘러보고 대화할 소재를 찾아보세요!"
            action={
              <Link to="/feed" className="btn-outline">
                카드 피드 둘러보기
              </Link>
            }
          />
        ) : list.length === 0 ? (
          <p className="muted center">이 분야에 저장한 카드가 없어요.</p>
        ) : (
          <ul className="saved-list">
            {list.map(({ card }) => (
              <li key={card.id} className="saved-item">
                <div className="news-card__head">
                  <CardMeta card={card} />
                  <SaveButton card={card} />
                </div>
                <button className="saved-item__title" onClick={() => navigate(`/saved/${card.id}`)}>
                  {card.title}
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>
    </Shell>
  )
}

/** 저장한 카드 하나를 크게 보는 화면 */
export function SavedDetailPage() {
  const { id } = useParams()
  const { saved } = useStore()
  const navigate = useNavigate()
  const device = useDevice()
  const item = saved.find((s) => s.card.id === id)
  if (!item) return <NotFoundPage />

  return (
    <Shell>
      <div className="sticky-top">
        {device !== 'mobile' && <AppHeader />}
        <div className="back-bar">
          <button className="icon-btn back-btn" onClick={() => navigate('/saved')} aria-label="뒤로">
            <ChevronRight size={24} />
          </button>
          <span>저장됨</span>
        </div>
      </div>
      <main className="feed-main">
        <NewsCard card={item.card} />
      </main>
    </Shell>
  )
}
