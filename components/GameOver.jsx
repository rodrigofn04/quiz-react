import React from 'react'
import './GameOver.css'
import { useContext } from 'react'
import { QuizContext } from '../src/context/quiz.jsx'
import WellDone from '../img/welldone.svg'

const GameOver = () => {
  const [quizState, dispatch] = useContext(QuizContext);
  return (
    <div id="game-over">
      <h2>Fim do Quiz</h2>
      <p>Você acertou {quizState.score} de {quizState.questions.length} perguntas.</p>
      <img src={WellDone} alt="Well Done" />
      <button onClick={() => dispatch({ type: "RESTART_QUIZ" })}>Reiniciar Quiz</button>
    </div>
  )
}

export default GameOver