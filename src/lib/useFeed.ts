import { useCallback, useEffect, useState } from 'react'
import { fetchFeed, OfflineError } from './api'
import type { FeedData } from '../data/types'

export type FeedState =
  | { status: 'loading' }
  | { status: 'error'; offline: boolean }
  | { status: 'ready'; data: FeedData }

// 뉴스 피드를 불러오고, 로딩/실패/성공 상태를 알려주는 훅
export function useFeed() {
  const [state, setState] = useState<FeedState>({ status: 'loading' })

  const request = useCallback(() => {
    fetchFeed()
      .then((data) => setState({ status: 'ready', data }))
      .catch((e) => setState({ status: 'error', offline: e instanceof OfflineError }))
  }, [])

  useEffect(request, [request]) // 처음 화면이 열릴 때 한 번 불러와요

  const reload = useCallback(() => {
    setState({ status: 'loading' })
    request()
  }, [request])

  return { state, reload }
}
