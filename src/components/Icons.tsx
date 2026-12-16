// 디자인에 쓰인 아이콘들을 SVG로 그려둔 파일이에요.
type P = { size?: number; className?: string }

export const BookmarkIcon = ({ size = 24, filled = false, className }: P & { filled?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      d="M6 3.5h12a.5.5 0 0 1 .5.5v16.2a.4.4 0 0 1-.65.31L12 16l-5.85 4.51A.4.4 0 0 1 5.5 20.2V4a.5.5 0 0 1 .5-.5Z"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
)

export const ChevronDown = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className={className} aria-hidden>
    <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ChevronRight = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className={className} aria-hidden>
    <path d="m7.5 5 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const RefreshIcon = ({ size = 18, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className={className} aria-hidden>
    <path
      d="M16 10a6 6 0 0 1-10.4 4.1M4 10a6 6 0 0 1 10.4-4.1M14.6 2.8v3.3h-3.3M5.4 17.2v-3.3h3.3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

export const QuoteIcon = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className={className} aria-hidden>
    <path
      fill="currentColor"
      d="M2 15V10.4C2 7.3 3.6 5.3 6.6 4.5l.6 1.4C5.6 6.5 4.8 7.6 4.7 9.2H8V15H2Zm9 0v-4.6c0-3.1 1.6-5.1 4.6-5.9l.6 1.4c-1.6.6-2.4 1.7-2.5 3.3H17V15h-6Z"
    />
  </svg>
)

export const CloseIcon = ({ size = 20, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" className={className} aria-hidden>
    <path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const CheckCircle = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden>
    <circle cx="11" cy="11" r="10" fill="#22c55e" />
    <path d="m6.5 11.2 3 3 6-6.2" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ErrorCircle = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden>
    <circle cx="11" cy="11" r="10" fill="#ef4444" />
    <path d="M11 6v6.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <circle cx="11" cy="15.8" r="1.2" fill="#fff" />
  </svg>
)

export const ClockIcon = ({ size = 18 }: P) => (
  <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden>
    <circle cx="9" cy="9" r="8" fill="#c7cbe6" />
    <path d="M9 5v4.3l2.8 1.7" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

export const NewsIcon = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <rect x="4" y="2.5" width="16" height="19" rx="1.5" fill="currentColor" />
    <path d="M7.5 7h9M7.5 10h9" stroke="var(--icon-inverse, #fff)" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const GearIcon = ({ size = 24, className }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M10.3 2h3.4l.5 2.6c.6.2 1.2.5 1.7.9l2.5-.9 1.7 3-2 1.7a7 7 0 0 1 0 1.9l2 1.7-1.7 3-2.5-.9c-.5.4-1.1.7-1.7.9l-.5 2.6h-3.4l-.5-2.6a7 7 0 0 1-1.7-.9l-2.5.9-1.7-3 2-1.7a7 7 0 0 1 0-1.9l-2-1.7 1.7-3 2.5.9c.5-.4 1.1-.7 1.7-.9L10.3 2ZM12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"
      transform="translate(0 1)"
    />
  </svg>
)
