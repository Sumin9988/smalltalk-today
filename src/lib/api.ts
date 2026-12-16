// 뉴스 데이터를 가져오는 곳이에요.
// 지금은 예시 데이터를 돌려주지만, 나중에 진짜 서버(API) 주소로 바꾸면 화면 코드는 그대로 둘 수 있어요.
import { SAMPLE_FEED } from '../data/news'
import type { FeedData } from '../data/types'

export async function fetchFeed(): Promise<FeedData> {
  if (!navigator.onLine) throw new OfflineError()
  // 서버에서 받아오는 것처럼 잠깐 기다려요 (로딩 화면 확인용)
  await new Promise((r) => setTimeout(r, 600))
  return SAMPLE_FEED
}

export class OfflineError extends Error {
  constructor() {
    super('offline')
  }
}
