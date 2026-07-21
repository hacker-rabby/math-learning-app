import { CATEGORY_ICONS,speakNumber } from "../utils/assets"

export default function NumberCard({ number, category = 'NUMBER' }) {
  const icon = CATEGORY_ICONS[category] ?? '🍎'

  return (
    <div
      className="number-card"
      onClick={() => speakNumber(number)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && speakNumber(number)}
      style={{
        cursor: 'pointer',
        textAlign: 'center',
        padding: 16,
        border: '2px solid #ddd',
        borderRadius: 12,
        minWidth: 100,
        userSelect: 'none',
      }}
    >
      <div style={{ fontSize: 40, lineHeight: 1.2 }}>
        {icon.repeat(number)}
      </div>
      <div style={{ fontSize: 28, fontWeight: 'bold', marginTop: 8 }}>
        {number}
      </div>
    </div>
  )
}