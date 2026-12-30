import {ActionType} from "../interfaces/IAction.ts";
import { useQuiz } from "../contexts/QuizContext.tsx";
import { Status } from "../interfaces/Status.ts";

function FinishScreen() {
    const {status, points, maxPossiblePoints, highscore, dispatch} = useQuiz()
    const percentage = (points/maxPossiblePoints) * 100;
    let emoji;
    if (percentage === 100) emoji = '🏅'
    if (percentage >= 80 && percentage < 100) emoji = '🎉'
    if (percentage >= 50 && percentage < 80) emoji = '😸'
    if (percentage >= 0 && percentage < 50) emoji = '🤔'
    if (percentage === 0) emoji = '🤦'
    return status === Status.FINISHED && (
        <>
            <p className="result">
                <span>{emoji}</span>
                You scored <strong>{points}</strong> out of {maxPossiblePoints} ({Math.round(percentage)}%)
            </p>
            <p className='highscore'>(Highscore: {highscore} points)</p>
            <button className='btn btn-ui' onClick={()=> dispatch({type: ActionType.RESTART})}>
                Restart Quiz
            </button>
        </>
    );
}

export default FinishScreen;