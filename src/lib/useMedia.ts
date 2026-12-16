import { useEffect, useState } from 'react'

// 화면 크기 구분: 모바일(<768) / 태블릿(768~1199) / PC(1200~)
export type Device = 'mobile' | 'tablet' | 'pc'

const get = (): Device =>
  window.innerWidth >= 1200 ? 'pc' : window.innerWidth >= 768 ? 'tablet' : 'mobile'

export function useDevice(): Device {
  const [device, setDevice] = useState(get)
  useEffect(() => {
    const onResize = () => setDevice(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return device
}
