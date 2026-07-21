import { useState } from 'react'
import { speakNumber } from '../utils/assets'


const problems = [
  { a: 2, b: 1 },
  { a: 3, b: 1 },
  { a: 4, b: 2 },
  { a: 5, b: 2 },
  { a: 5, b: 3 },
  { a: 6, b: 4 },
  { a: 7, b: 3 },
  { a: 8, b: 5 },
  { a: 10, b: 4 },
  { a: 10, b: 7 },
]

const ICON = '🍎'

export default function Subtraction() {
  const [current, setCurrent] = useState(0)
  const [revealed, setRevealed] = useState(false)

  const { a, b } = problems[current]
  const difference = a - b

  function handleReveal() {
    if (revealed) return
    setRevealed(true)
    speakNumber(difference)
  }

  function handleNext() {
    setRevealed(false)
    setCurrent((c) => (c + 1) % problems.length)
  }

  return (
    <div className="page">
      <h1>Learn Subtraction ➖</h1>
      <p>Cross out the ones taken away, then tap to see the answer!</p>

      <div
        className="card animate-pop"
        style={{ maxWidth: 480, textAlign: 'center', padding: 24, margin: '0 auto' }}
      >
        <div style={{ fontSize: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
          {Array.from({ length: a }, (_, i) => (
            <span
              key={i}
              style={{
                opacity: i >= a - b ? 0.25 : 1,
                textDecoration: i >= a - b ? 'line-through' : 'none',
              }}
            >
              {ICON}
            </span>
          ))}
        </div>

        <h2 style={{ marginTop: 16 }}>
          {a} - {b} = {revealed ? difference : '?'}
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
              {ICON.repeat(difference) || '— none left —'}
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