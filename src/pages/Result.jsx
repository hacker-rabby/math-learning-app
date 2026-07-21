import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import confetti from 'canvas-confetti'
import BigButton from '../components/BigButton'

export default function Result() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const score = state?.score ?? 0
  const total = state?.total ?? 0
  const stars = total > 0 ? Math.round((score / total) * 5) : 0

  useEffect(() => {
    if (score / total >= 0.6) {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 } })
    }
  }, [score, total])

  return (
    <div className="page">
      <h1 className="animate-pop">Great Job! 🎉</h1>
      <div className="card" style={{ textAlign: 'center', minWidth: 260 }}>
        <p style={{ fontSize: '1.4rem' }}>Score</p>
        <p style={{ fontSize: '2.5rem', margin: 0, color: 'var(--color-primary)' }}>{score}/{total}</p>
        <p style={{ fontSize: '2rem' }}>{'⭐'.repeat(stars)}{'☆'.repeat(5 - stars)}</p>
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
        <BigButton onClick={() => navigate('/quiz')}>Play Again</BigButton>
        <BigButton variant="secondary" onClick={() => navigate('/')}>Home</BigButton>
      </div>
    </div>
  )
}
