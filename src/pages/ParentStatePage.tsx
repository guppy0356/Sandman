import { useState } from 'react'
import { TitleInput } from '../components/TitleInput'
import { TitleDisplay } from '../components/TitleDisplay'
import { Unrelated } from '../components/Unrelated'
import { useRenderCount } from '../hooks/useRenderCount'

export function ParentStatePage() {
  const [title, setTitle] = useState('')
  const { renderCount, ref } = useRenderCount()

  return (
    <div ref={ref} className="page">
      <h2>Parent State Pattern</h2>
      <p className="description">
        Parent owns <code>useState</code>. Changing title re-renders the parent and <strong>all children</strong>.
      </p>
      <p className="render-count">ParentStatePage render count: {renderCount}</p>
      <div className="components-grid">
        <TitleInput title={title} setTitle={setTitle} />
        <TitleDisplay title={title} />
        <Unrelated />
      </div>
    </div>
  )
}
