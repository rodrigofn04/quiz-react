import { createContext, useReducer } from "react";
import questions from '../data/questions_complete.js'

const STAGES= ["start", "category", "playing", "end"];

const initialState = {
  questions,
  currentQuestion: 0,
  score: 0,
  stage: STAGES[0], 
  answerSelected: false,
  answers: [],
  help: false,
};

const quizReducer = (state, action) => {
  switch (action.type) {
    case "CHANGE_STATE":
      return {
        ...state,
        stage: STAGES[1],
      };
      
      case "START_GAME":
        let quizQuestions = null;

        state.questions.forEach((question) => {
          if (question.category === action.payload) {
            quizQuestions = question.questions;
          }})
          return {
            ...state,
            questions: quizQuestions,
            stage: STAGES[2], }

    case "REORDER_QUESTIONS":
      const shuffledQuestions = state.questions.sort(() => {
        return Math.random() - 0.5;
      });

      return {
        ...state,
        questions: shuffledQuestions,
      };

    case "CHANGE_QUESTION":
      const nextQuestion = state.currentQuestion + 1;
      const isQuizFinished = nextQuestion >= state.questions.length;

      return {
        ...state,
        currentQuestion: isQuizFinished ? 0 : nextQuestion,
        stage: isQuizFinished ? STAGES[3] : state.stage,
        answerSelected: false,
        help: false,
      };

    case "SELECT_OPTION":
      if (state.answerSelected) return state;

      const answer = action.payload.answer;
      const option = action.payload.option;
      let correct = false;

      if (answer === option) {
        correct = true;
      }

      return {
        ...state,
        answerSelected: true,
        selectedOption: option,
        score: correct ? state.score + 1 : state.score,
      };

      case "RESTART_QUIZ":
        return initialState;

      case "SHOW_TIP":
        return {
          ...state,
          help: "tip",
        };

    case "REMOVE_OPTION": {
      const questions = [...state.questions];

      const current = { ...questions[state.currentQuestion] };

      const wrongIndexes = current.options
        .map((opt, idx) => (opt !== current.answer ? idx : -1))
        .filter(idx => idx !== -1);

      const indexToRemove =
        wrongIndexes[Math.floor(Math.random() * wrongIndexes.length)];

      const optionToRemove = current.options[indexToRemove];

      const newOptions = [...current.options];
      newOptions.splice(indexToRemove, 1);
      current.options = newOptions;
      questions[state.currentQuestion] = current;

      return {
        ...state,
        questions,
        optionToRemove,
        help: "remove",
      };
    }
      
    default:
      return state;
  }
}


export const QuizContext = createContext();
export const QuizProvider = ({ children }) => {
    const value = useReducer(quizReducer, initialState);



  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}