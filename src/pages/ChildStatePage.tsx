import { TitleInput } from '../components/TitleInput'
import { TitleDisplay } from '../components/TitleDisplay'
import { Unrelated } from '../components/Unrelated'
import { useRenderCount } from '../hooks/useRenderCount'

export function ChildStatePage() {
  const { renderCount, ref } = useRenderCount()

  return (
    <div ref={ref} className="page">
      <h2>Child State Pattern</h2>
      <p className="description">
        Each child owns its own <code>useState</code>. Changing title re-renders <strong>only TitleInput</strong>.
      </p>
      <p className="render-count">ChildStatePage render count: {renderCount}</p>
      <div className="components-grid">
        <TitleInput />
        <TitleDisplay />
        <Unrelated />
      </div>
    </div>
  )
}
