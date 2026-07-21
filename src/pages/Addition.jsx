import { useState } from 'react'
import { speakNumber } from '../utils/assets'


const problems = [
  { a: 1, b: 1 },
  { a: 2, b: 1 },
  { a: 2, b: 2 },
  { a: 3, b: 2 },
  { a: 4, b: 1 },
  { a: 3, b: 3 },
  { a: 4, b: 4 },
  { a: 5, b: 3 },
  { a: 5, b: 5 },
  { a: 6, b: 4 },
]

const ICON = '🍎'

export default function Addition() {
  const [current, setCurrent] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const { a, b } = problems[current]
  const sum = a + b

  function handleReveal() {
    if (revealed) return
    setRevealed(true)
    speakNumber(sum)
  }

  function handleNext() {
    setRevealed(false)
    setCurrent((c) => (c + 1) % problems.length)
  }

  return (
    <div className="page">
      <h1>Learn Addition ➕</h1>
      <p>Count the groups, then tap to see the answer!</p>

      <div
        className="card animate-pop"
        style={{ maxWidth: 480, textAlign: 'center', padding: 24, margin: '0 auto' }}
      >
        <div style={{ fontSize: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <span>{ICON.repeat(a)}</span>
          <span style={{ fontSize: 32, fontWeight: 'bold' }}>+</span>
          <span>{ICON.repeat(b)}</span>
        </div>

        <h2 style={{ marginTop: 16 }}>
          {a} + {b} = {revealed ? sum : '?'}
        </h2>

        {!revealed ? (
          <button
            onClick={handleReveal}
            style={{
              fontSize: '1.2rem',
              padding: '12px 24px',
              borderRadius: 12,
              border: 'none',
              background: '#4CAF50',
              color: 'white',
              cursor: 'pointer',
            }}
          >
            Show Answer 🔍
          </button>
        ) : (
          <>
            <p className="animate-bounce" style={{ fontSize: '1.5rem' }}>
              {ICON.repeat(sum)}
            </p>
            <button
              onClick={handleNext}
              style={{
                fontSize: '1.2rem',
                padding: '12px 24px',
                borderRadius: 12,
                border: 'none',
                background: '#2196F3',
                color: 'white',
                cursor: 'pointer',
              }}
            >
              Next ➡️
            </button>
          </>
        )}
      </div>

      <p style={{ marginTop: 16, textAlign: 'center' }}>
        Problem {current + 1} of {problems.length}
      </p>
    </div>
  )
}