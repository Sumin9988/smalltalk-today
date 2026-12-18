// 뉴스 카드 한 장: 제목, 3줄 요약, "이렇게 말해보세요", 복사·저장 버튼
import { useState } from 'react'
import { track } from '@amplitude/unified'
import type { NewsCard as Card } from '../data/types'
import { categoryLabel } from '../data/news'
import { SAVE_LIMIT, useStore } from '../lib/store'
import { BookmarkIcon, ChevronDown, ChevronRight, ClockIcon, QuoteIcon, RefreshIcon } from './Icons'
import { ConfirmDialog, Sheet } from './Overlays'

export function CardMeta({ card }: { card: Card }) {
  return (
    <div className="card-meta">
      <span className="badge">{categoryLabel(card.category)}</span>
      <span className="card-meta__date">{card.dateLabel}</span>
    </div>
  )
}

/** 저장 버튼 + 50개 초과 팝업까지 한 번에 처리 */
export function SaveButton({ card }: { card: Card }) {
  const { isSaved, toggleSave, saveReplacingOldest, showToast } = useStore()
  const [askReplace, setAskReplace] = useState(false)
  const saved = isSaved(card.id)

  const onClick = () => {
    const result = toggleSave(card)
    if (result === 'limit') setAskReplace(true)
    else showToast(result === 'saved' ? '저장했어요!' : '저장을 취소했어요.')
  }

  return (
    <>
      <button
        className={'icon-btn save-btn' + (saved ? ' is-saved' : '')}
        onClick={onClick}
        aria-pressed={saved}
        aria-label={saved ? '저장 취소' : '저장'}
      >
        <BookmarkIcon filled={saved} />
      </button>
      {askReplace && (
        <ConfirmDialog
          title="가장 오래된 카드를 삭제하고 이 카드를 저장할까요?"
          message={`카드 피드는 ${SAVE_LIMIT}개까지 저장할 수 있어요. 저장한 지 가장 오래된 카드를 지우고 이 카드를 저장할까요?`}
          confirmLabel="저장"
          onClose={() => setAskReplace(false)}
          onConfirm={() => {
            saveReplacingOldest(card)
            setAskReplace(false)
            showToast('저장했어요!')
          }}
        />
      )}
    </>
  )
}

export function NewsCard({ card }: { card: Card }) {
  const { showToast } = useStore()
  const [open, setOpen] = useState(false)
  const [talkIndex, setTalkIndex] = useState(0)
  const [showRelated, setShowRelated] = useState(false)
  const talk = card.talks[talkIndex]

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(talk)
      track('Talk Copied')
      showToast('복사했어요!')
    } catch {
      showToast('복사에 실패했어요. 다시 시도해 주세요.', 'error')
    }
  }

  return (
    <article className="news-card">
      <div className="news-card__top">
        <div className="news-card__head">
          <CardMeta card={card} />
          <SaveButton card={card} />
        </div>
        <h2 className="news-card__title">{card.title}</h2>

        <div className={'summary' + (open ? ' is-open' : '')}>
          <button className="summary__toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
            이슈 3줄 요약
            <ChevronDown className="summary__chevron" />
          </button>
          {open && (
            <div className="summary__body">
              <ul>
                {card.summary.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <button className="btn-outline btn-sm summary__related" onClick={() => setShowRelated(true)}>
                관련 기사 보기
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="news-card__talk">
        <div className="talk-head">
          <span className="talk-head__label">
            <QuoteIcon /> 이렇게 말해보세요
          </span>
          <button
            className="talk-counter"
            onClick={() => setTalkIndex((i) => (i + 1) % card.talks.length)}
            aria-label="다른 문장 보기"
          >
            <b>{talkIndex + 1}</b>&nbsp;/ {card.talks.length}
            <RefreshIcon />
          </button>
        </div>
        <p className="talk-box">{talk}</p>
        <button className="btn-primary btn-block" onClick={copy}>
          복사
        </button>
      </div>

      {showRelated && (
        <Sheet title="관련 기사 보기" onClose={() => setShowRelated(false)}>
          <ul className="related-list">
            {card.related.map((a) => (
              <li key={a.title}>
                <a href={a.url} className="related-item" onClick={(e) => a.url === '#' && e.preventDefault()}>
                  <div>
                    <p className="related-item__title">{a.title}</p>
                    <p className="related-item__time">
                      <ClockIcon /> <b>발행시간</b> {a.publishedAt}
                    </p>
                  </div>
                  <ChevronRight />
                </a>
              </li>
            ))}
          </ul>
        </Sheet>
      )}
    </article>
  )
}

/** 로딩 중에 보여주는 회색 카드 (스켈레톤) */
export function NewsCardSkeleton() {
  return (
    <div className="news-card news-card--skeleton" aria-hidden>
      <div className="news-card__top">
        <div className="sk sk--chip" />
        <div className="sk sk--line" />
        <div className="sk sk--line sk--short" />
        <div className="sk sk--box" />
      </div>
      <div className="news-card__talk">
        <div className="sk sk--line sk--short" />
        <div className="sk sk--talk" />
        <div className="sk sk--btn" />
      </div>
    </div>
  )
}
