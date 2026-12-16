// 작은 화면 조각들: 섹션 제목, 랭킹 목록, 빈 화면/오류 안내
import type { ReactNode } from 'react'
import type { NewsCard } from '../data/types'
import pickIcon from '../assets/icon-pick.png'
import crownIcon from '../assets/icon-crown.png'

export function SectionHead({ kind }: { kind: 'pick' | 'ranking' }) {
  return kind === 'pick' ? (
    <div className="section-head">
      <h2>
        <img src={pickIcon} alt="" width={24} height={24} /> Today Pick
      </h2>
      <p>분야별로 가장 인기있는 뉴스를 하나씩 모았어요.</p>
    </div>
  ) : (
    <div className="section-head">
      <h2>
        <img src={crownIcon} alt="" width={24} height={24} /> 오늘 대화하기 좋은 뉴스 TOP 10
      </h2>
      <p>대화에 꺼내기 좋으면서, 오늘 인기 있는 뉴스만 모았어요.</p>
    </div>
  )
}

export function RankingList({
  cards,
  onSelect,
  compact = false,
}: {
  cards: NewsCard[]
  onSelect: (card: NewsCard) => void
  compact?: boolean
}) {
  return (
    <ol className={'ranking' + (compact ? ' ranking--compact' : '')}>
      {cards.map((c, i) => (
        <li key={c.id}>
          <button className="ranking__item" onClick={() => onSelect(c)}>
            <span className="ranking__no">{i + 1}</span>
            <span className="ranking__title">{c.title}</span>
          </button>
        </li>
      ))}
    </ol>
  )
}

export function StateMessage({
  image,
  title,
  message,
  action,
}: {
  image?: string
  title: string
  message: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="state">
      {image && <img src={image} alt="" width={200} height={100} />}
      <h2 className="state__title">{title}</h2>
      <p className="state__msg">{message}</p>
      {action}
    </div>
  )
}
