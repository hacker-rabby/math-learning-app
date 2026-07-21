import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import LearnNumbers from './pages/LearnNumbers'
import Addition from './pages/Addition'
import Subtraction from './pages/Subtraction'
import Quiz from './pages/Quiz'
import Result from './pages/Result'
import About from './pages/About'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn" element={<LearnNumbers />} />
        <Route path="/addition" element={<Addition></Addition>}></Route>
        <Route path="/subtraction" element={<Subtraction></Subtraction>}></Route>
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/result" element={<Result />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}
