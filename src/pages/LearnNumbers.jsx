import { useEffect } from 'react'
import NumberCard from '../components/NumberCard'
import { speakNumber } from '../utils/assets'

const COUNT = 10 

export default function LearnNumbers() {
  const numbers = Array.from({ length: COUNT }, (_, i) => i + 1)

  useEffect(()=>{
    function handleKeyDown(e){
      const pressed = Number(e.key)

      if(!Number.isNaN(pressed) && pressed>=1 && pressed<=COUNT){
        speakNumber(pressed)
      }
    }

    window.addEventListener('keydown',handleKeyDown)
    return () => window.removeEventListener('keydown',handleKeyDown)
  })

  return (
    <div className="page">
      <h1>Learn Numbers 🍎</h1>
      <p>Tap a card to hear the number!</p>
      <div
        style={{
          display: 'flex',
          gap: 24,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {numbers.map((n) => (
          <NumberCard key={n} number={n} category="NUMBER" />
        ))}
      </div>
    </div>
  )
}