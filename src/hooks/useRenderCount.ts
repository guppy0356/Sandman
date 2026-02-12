import { useRef, useEffect } from 'react'

export function useRenderCount() {
  const count = useRef(0)
  const ref = useRef<HTMLDivElement>(null)

  count.current += 1

  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.classList.add('flash')
    const timer = setTimeout(() => el.classList.remove('flash'), 300)
    return () => {
      clearTimeout(timer)
      el.classList.remove('flash')
    }
  })

  return { renderCount: count.current, ref }
}
