import { useNavigate } from 'react-router-dom'
import BigButton from '../components/BigButton'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="page">
      <h1 className="animate-pop" style={{ fontSize: '3rem', color: 'var(--color-primary)' }}>
        🌟 Math Adventure 🌟
      </h1>
      <p style={{ fontSize: '1.3rem', marginBottom: 40 }}>Let's learn numbers and have fun!</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <BigButton onClick={() => navigate('/learn')}>Start Learning</BigButton>
        <BigButton variant="secondary" onClick={() => navigate('/quiz')}>Play Quiz</BigButton>
        <BigButton variant="accent" onClick={() => navigate('/about')}>About</BigButton>
      </div>
    </div>
  )
}
