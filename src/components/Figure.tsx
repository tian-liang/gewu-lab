interface Props {
  /** SVG 内层标记（不含根 <svg> 标签） */
  markup: string
}

/**
 * 几何题配图。markup 为 SVG 内部标记，统一 viewBox 320×220、
 * 线条 #1A2332、数值 #0F766E（规约见 scripts/figure-spec.md）。
 */
export default function Figure({ markup }: Props) {
  return (
    <div
      style={{
        background: 'var(--bg-soft)',
        borderRadius: 'var(--r-sm)',
        padding: '12px 8px',
        margin: '12px 0',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <svg
        viewBox="0 0 320 220"
        style={{ width: '100%', maxWidth: 360, height: 'auto' }}
        role="img"
        aria-label="题目配图"
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    </div>
  )
}
