import './App.css'
import { QuizContext } from './context/quiz.jsx'
import { useContext, useEffect } from 'react'
import Welcome from '../components/Welcome'
import Question from '../components/Question'
import GameOver from '../components/GameOver'
import Category from '../components/Category.jsx'

function App() {
  const [quizState, dispatch] = useContext(QuizContext);

  return (
    <>
      <div className='App'>
        <h1>Quiz App</h1>
        {quizState.stage === 'start' && <Welcome />}
        {quizState.stage === 'category' && <Category/>}
        {quizState.stage === 'playing' && <Question />}
        {quizState.stage === 'end' && <GameOver />}
      </div>
    </>
  )
}

export default App
