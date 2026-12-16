// 앱 전체에서 쓰는 데이터 모양(타입)을 한곳에 모아둬요.

export type CategoryId = 'economy' | 'tech' | 'culture' | 'society' | 'environment'

export interface Category {
  id: CategoryId
  label: string
}

export interface RelatedArticle {
  title: string
  publishedAt: string // 예: "오늘, 08:30"
  url: string
}

export interface NewsCard {
  id: string
  category: CategoryId
  dateLabel: string // 예: "오늘", "어제", "10월 01일"
  title: string
  summary: [string, string, string] // 이슈 3줄 요약
  talks: string[] // "이렇게 말해보세요" 문장들
  related: RelatedArticle[]
}

export interface FeedData {
  cards: NewsCard[]
  ranking: string[] // 랭킹 TOP 10 (카드 id 순서)
}
