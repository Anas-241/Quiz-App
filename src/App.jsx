
import React, { useState } from 'react'

function App() {

  const data = [
    {
      id: 1,
      question: "Which hook is used to manage local state in a functional React component?",
      options: ["useEffect", "useState", "useContext", "useRef"],
      correctAnswer: "useState"
    },
    {
      id: 2,
      question: "What does JSX stand for?",
      options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Extra"],
      correctAnswer: "JavaScript XML"
    },
    {
      id: 3,
      question: "How do you pass data from a parent component to a child component?",
      options: ["Using state", "Using props", "Using Redux only", "Using localStorage"],
      correctAnswer: "Using props"
    },
    {
      id: 4,
      question: "Which method is commonly used to render a list of elements in React?",
      options: [".forEach()", ".filter()", ".map()", ".reduce()"],
      correctAnswer: ".map()"
    },
    {
      id: 5,
      question: "What happens when a component's state updates?",
      options: [
        "The page reloads",
        "The component re-renders",
        "All sibling components unmount",
        "Nothing changes"
      ],
      correctAnswer: "The component re-renders"
    }
  ]

  const [page, setPage] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})

  const currentQuestion = data[page]
  const handleOption = (option) => {
    if (selectedAnswers[page] !== undefined) {
      return
    }

    setSelectedAnswers({
      ...selectedAnswers,
      [page]: option
    })
  }
  const score = data.filter((item, index) => {
    return selectedAnswers[index] === item.correctAnswer
  }).length

  

 const handleNext = () => {
    if (page < data.length - 1) {
      setPage(page + 1)
    } 
  }
  const handleRestart = () => {
    setPage(0)
    setSelectedAnswers({})  
  }
   return (
    <div>

<h1> Quiz App</h1>
 <h2>no:{currentQuestion.id}  {currentQuestion.question}</h2>
{currentQuestion.options.map((option, index) => (

<button key={index} onClick={() => handleOption(option)}>{option}</button>
))}
{selectedAnswers[page] !== undefined && (

    <h3>Correct Answer: {currentQuestion.correctAnswer}</h3>
 )}
 <button onClick={handleNext} > next</button>
 <button onClick={()=>setPage(page-1)} disabled={page===0}>prev</button>
 <div>
         <h2>your score:{score}/5</h2>
        <button onClick={handleRestart}>Restart Quiz</button>
      </div>
     </div>
  )
}

export default App
