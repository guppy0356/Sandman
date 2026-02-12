import { useRenderCount } from '../hooks/useRenderCount'

export function Unrelated() {
  const { renderCount, ref } = useRenderCount()

  return (
    <div ref={ref} className="component-box">
      <h3>Unrelated</h3>
      <p className="display-value">I have nothing to do with title</p>
      <p className="render-count">Render count: {renderCount}</p>
    </div>
  )
}
