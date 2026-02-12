import { useState } from 'react'
import { useRenderCount } from '../hooks/useRenderCount'

type Props = {
  title?: string
  setTitle?: (title: string) => void
}

export function TitleInput({ title, setTitle }: Props) {
  const [localTitle, setLocalTitle] = useState('')
  const { renderCount, ref } = useRenderCount()

  const isExternal = setTitle !== undefined
  const value = isExternal ? (title ?? '') : localTitle

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isExternal) {
      setTitle(e.target.value)
    } else {
      setLocalTitle(e.target.value)
    }
  }

  return (
    <div ref={ref} className="component-box">
      <h3>TitleInput</h3>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder="Enter title..."
      />
      <p className="render-count">Render count: {renderCount}</p>
    </div>
  )
}
