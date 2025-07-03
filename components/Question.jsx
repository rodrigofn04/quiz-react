import React from 'react'
import './Question.css'
import { QuizContext } from "../src/context/quiz.jsx"
import Options from './Options.jsx'


const Question = () => {
  const [quizState, dispatch] = React.useContext(QuizContext);
  const currentQuestion = quizState.questions[quizState.currentQuestion];
  const onSelectOption = (option) => {
    if (quizState.answerSelected) return;
    dispatch({ type: "SELECT_OPTION", payload: {answer: currentQuestion.answer, option} });
  };

  return (
    <div id="question">
      <p>Pergunta {quizState.currentQuestion + 1} de {quizState.questions.length}</p>
      <h2>{quizState.questions[quizState.currentQuestion].question}</h2>
      <div id="options-container">
        {currentQuestion.options.map((option, index) => (
          <Options 
          option={option} 
          key={index} 
          answer={currentQuestion.answer} 
          selectOption = {() => onSelectOption(option)}
          hide={quizState.optionToRemove === option ? "hide" : null}
          />))}
      </div>

      {!quizState.answerSelected && !quizState.help &&(
        <>
          {currentQuestion.tip && (
          <button onClick={() => dispatch({ type: "SHOW_TIP"})}>Dica</button>)}
          <button onClick={() => dispatch({type: "REMOVE_OPTION"})}>
            Tirar uma opção</button>
        </>
      )}

        {!quizState.answerSelected && quizState.help === 'tip' && (<p>{currentQuestion.tip}</p>)}
        { quizState.answerSelected && (
          <button id="next-question" onClick={() => dispatch({ type: "CHANGE_QUESTION" })}>Continuar</button>
        )}
    </div>
  )
}

export default Question