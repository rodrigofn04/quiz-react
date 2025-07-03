import React from 'react'
import './Options.css'
import { useContext } from 'react'
import { QuizContext } from '../src/context/quiz.jsx'

const Options = ({option, selectOption, answer}) => {
    const [quizState, dispatch] = useContext(QuizContext);
    const currentQuestion = quizState.questions[quizState.currentQuestion];

    return (
    <div className={`option 
    ${quizState.answerSelected && option !== answer ? 'wrong' : ''} 
    ${quizState.answerSelected && option === currentQuestion.answer && answer ? 'correct' : ''}`
  } 
    onClick={() => selectOption(option)}>
        <p>{option}</p>
    </div>
  )
}

export default Options