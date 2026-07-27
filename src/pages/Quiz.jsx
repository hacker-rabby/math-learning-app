import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { questionService, scoreService } from '../services/api'
import BigButton from '../components/BigButton'

export default function Quiz() {
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState(null) // 'correct' | 'wrong' | null
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    questionService.getAll()
      .then((res) => setQuestions(res.data))
      .catch((err) => console.error('Failed to load questions', err))
  }, [])

  if (questions.length === 0) {
    return <div className="page"><p>Loading quiz…</p></div>
  }

  const q = questions[current]

  function handleAnswer(option) {
    if (feedback) return // ignore extra clicks while feedback is showing
    setSelected(option)
    const isCorrect = option === q.correctAnswer
    setFeedback(isCorrect ? 'correct' : 'wrong')
    if (isCorrect) setScore((s) => s + 1)

    setTimeout(() => {
      setFeedback(null)
      setSelected(null)
      if (current + 1 < questions.length) {
        setCurrent((c) => c + 1)
      } else {
        scoreService.save({
          studentName: 'Player 1',
          score: isCorrect ? score + 1 : score,
          totalQuestion: questions.length,
        }).finally(() => {
          navigate('/result', { state: { score: isCorrect ? score + 1 : score, total: questions.length } })
        })
      }
    }, 200)
  }

  const options = [q.optionA, q.optionB, q.optionC].filter(Boolean)

  return (
    <div className="page">
      <h1 style={{ marginBottom:3, marginLeft:10 }}>Quiz Time! 🧩</h1>
      <p style={{ marginBottom: 10 }}>Question {current + 1} of {questions.length}</p>

      <div className={`card animate-pop ${feedback === 'wrong' ? 'animate-shake' : ''}`} style={{ maxWidth: 420, textAlign: 'center' }}>
        {q.image && <img src={`/assets/images/${q.image}`} alt="" style={{ width: '300px',height:'250px', borderRadius: 10, marginBottom: 5 }} />}
        <h2>{q.question}</h2>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 3 }}>
          {options.map((opt) => (
            <BigButton
              key={opt}
              variant={selected === opt ? (feedback === 'correct' ? 'secondary' : 'primary') : 'accent'}
              onClick={() => handleAnswer(opt)}
              disabled={!!feedback}
            >
              {opt}
            </BigButton>
          ))}
        </div>

        {feedback === 'correct' && <p className="animate-bounce" style={{ fontSize: '1.5rem' }}>😊 Correct!</p>}
        {feedback === 'wrong' && <p style={{ fontSize: '1.5rem' }}>😢 Try Again</p>}
      </div>
    </div>
  )
}
