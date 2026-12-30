import {ActionType} from "../interfaces/IAction.ts";
import { useQuiz } from "../contexts/QuizContext.tsx";

function NextButton() {
    const {dispatch, answer, index, numQuestions} = useQuiz()
     if (answer === null) return null;
    if (index < numQuestions - 1)
    return (
        <button className="btn btn-ui" onClick={()=> dispatch({type: ActionType.NEXT_QUESTION})}>
            Next
        </button>
    );
    if (index === numQuestions - 1){
        return (
            <button className="btn btn-ui" onClick={()=> dispatch({type: ActionType.FINISH})}>
                Finish
            </button>
        )
    }
}

export default NextButton;