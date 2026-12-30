import { useQuiz } from "../contexts/QuizContext";
import { Status } from "../interfaces/Status";

function ErrorCmp  () {
    const {status} = useQuiz()
    return status === Status.ERROR && (
        <p className="error">
            <span>💥</span> There was an error fetching questions.
        </p>
    );
}

export default ErrorCmp;