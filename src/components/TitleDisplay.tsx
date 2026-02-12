import { useRenderCount } from '../hooks/useRenderCount'

type Props = {
  title?: string
}

export function TitleDisplay({ title }: Props) {
  const { renderCount, ref } = useRenderCount()

  return (
    <div ref={ref} className="component-box">
      <h3>TitleDisplay</h3>
      <p className="display-value">{title !== undefined ? title || '(empty)' : '(no data)'}</p>
      <p className="render-count">Render count: {renderCount}</p>
    </div>
  )
}
