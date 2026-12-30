import {ActionPayloadType} from "../interfaces/IAction.ts";
import { useQuiz } from "../contexts/QuizContext.tsx";

function Options() {
    const {questions, index, answer, dispatch} = useQuiz()
    const question = questions[index]
    const hasAnswered = answer !== null;
    return (
        <div className='options'>
            {question.options.map((option, index) => (
            <button
                key={option}
                disabled={hasAnswered}
                className={`btn btn-option ${index === answer ? 
                    "answer" : ""} ${hasAnswered && (index === question.correctOption ? "correct" : "wrong")}`}
                onClick={() => dispatch({type: ActionPayloadType.NEW_ANSWER, payload: index})}
            >{option}</button> ))}
        </div>
    )
}

export default Options;