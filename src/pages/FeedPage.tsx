// 메인 화면: 랭킹 / Today Pick / 분야별 카드
import { useMemo } from 'react'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AppHeader, Shell, Tabs, type TabItem } from '../components/Layout'
import { NewsCard, NewsCardSkeleton } from '../components/NewsCard'
import { RankingList, SectionHead, StateMessage } from '../components/Blocks'
import { CATEGORIES } from '../data/news'
import type { FeedData, NewsCard as Card } from '../data/types'
import { useFeed } from '../lib/useFeed'
import { useDevice } from '../lib/useMedia'
import errorImg from '../assets/error.png'

const VALID_TABS = ['ranking', 'pick', ...CATEGORIES.map((c) => c.id)]

export default function FeedPage() {
  const { tab = 'pick' } = useParams()
  const navigate = useNavigate()
  const device = useDevice()
  const { state, reload } = useFeed()

  if (!VALID_TABS.includes(tab)) return <Navigate to="/404" replace />
  // PC에서는 랭킹이 오른쪽에 항상 보이니까 랭킹 탭이 없어요
  if (device === 'pc' && tab === 'ranking') return <Navigate to="/feed/pick" replace />

  const tabs: TabItem[] = [
    ...(device === 'pc' ? [] : [{ key: 'ranking', label: '랭킹' }]),
    { key: 'pick', label: 'Today Pick' },
    ...CATEGORIES.map((c) => ({ key: c.id, label: c.label })),
  ]

  const openCard = (card: Card) => navigate(`/feed/${card.category}?id=${card.id}`)

  let content
  if (state.status === 'loading') {
    content = tab === 'ranking' ? <div className="sk sk--ranking" /> : <NewsCardSkeleton />
  } else if (state.status === 'error') {
    content = state.offline ? (
      <StateMessage
        title="인터넷 연결을 확인해 주세요"
        message="연결 후 다시 시도해주세요."
        action={<RetryButton onClick={reload} />}
      />
    ) : (
      <StateMessage
        image={errorImg}
        title="카드 뉴스를 불러오지 못했어요."
        message="잠시 후 다시 시도해주세요."
        action={<RetryButton onClick={reload} />}
      />
    )
  } else {
    content = <TabContent tab={tab} data={state.data} onOpenCard={openCard} />
  }

  return (
    <Shell>
      <div className="sticky-top">
        <AppHeader />
        <Tabs items={tabs} active={tab} onSelect={(k) => navigate(`/feed/${k}`)} />
      </div>
      <div className={device === 'pc' ? 'feed-grid' : ''}>
        <main className="feed-main">{content}</main>
        {device === 'pc' && state.status === 'ready' && (
          <aside className="ranking-panel">
            <h2>오늘 대화하기 좋은 뉴스 TOP 10</h2>
            <p>대화에 꺼내기 좋으면서, 오늘 인기 있는 뉴스만 모았어요.</p>
            <RankingList cards={rankingCards(state.data)} onSelect={openCard} compact />
          </aside>
        )}
      </div>
    </Shell>
  )
}

function RetryButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="btn-outline" onClick={onClick}>
      다시 시도하기
    </button>
  )
}

const rankingCards = (data: FeedData) =>
  data.ranking.map((id) => data.cards.find((c) => c.id === id)).filter((c): c is Card => !!c)

function TabContent({ tab, data, onOpenCard }: { tab: string; data: FeedData; onOpenCard: (c: Card) => void }) {
  if (tab === 'ranking') {
    return (
      <>
        <SectionHead kind="ranking" />
        <RankingList cards={rankingCards(data)} onSelect={onOpenCard} />
      </>
    )
  }
  if (tab === 'pick') {
    // 카테고리 순서(경제→테크→문화→사회→환경)대로 하나씩, 총 5개
    const picks = CATEGORIES.map((c) => data.cards.find((card) => card.category === c.id)).filter(
      (c): c is Card => !!c,
    )
    return (
      <>
        <SectionHead kind="pick" />
        <div className="card-list">
          {picks.map((c) => (
            <NewsCard key={c.id} card={c} />
          ))}
        </div>
      </>
    )
  }
  return <CategoryFeed category={tab} cards={data.cards.filter((c) => c.category === tab)} />
}

/** 분야별 탭: 카드 한 장 + "다른 뉴스로 바꾸기" */
function CategoryFeed({ category, cards }: { category: string; cards: Card[] }) {
  const [params, setParams] = useSearchParams()
  const index = useMemo(() => Math.max(0, cards.findIndex((c) => c.id === params.get('id'))), [cards, params])
  const card = cards[index]
  if (!card) return null

  const next = () => setParams({ id: cards[(index + 1) % cards.length].id }, { replace: true })

  return (
    <>
      <div className="swap-row">
        {cards.length > 1 && (
          <button className="link-btn" onClick={next}>
            다른 뉴스로 바꾸기
          </button>
        )}
      </div>
      <NewsCard key={category + card.id} card={card} />
    </>
  )
}
