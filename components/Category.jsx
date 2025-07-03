import React from 'react'
import './Category.css'
import { QuizContext } from "../src/context/quiz.jsx"
import { useContext } from 'react'
import CategoryImg from "../img/category.svg"

const Category = () => {
    const [quizState, dispatch] = useContext(QuizContext);

    const chooseCategoryAndReorderQuestions = (category) => {
        dispatch({ type: "START_GAME", payload: category });
        dispatch({ type: "REORDER_QUESTIONS" });
    }

    return (
    <div id='category'>
            <h2>Escolha uma categoria</h2>
            <p>As perguntas serão diferentes para cada uma das linguagens abaixo:</p>
            <div id="category-container">{quizState.questions.map((question, index) => (
                <button 
                    key={question.category} 
                    onClick={() => chooseCategoryAndReorderQuestions(question.category)}>
                    {question.category}
                </button>)
            )}</div>
            <img src={CategoryImg} alt="categorias" />
        </div>
    )
}


export default Category