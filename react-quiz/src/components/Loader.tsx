import { useQuiz } from "../contexts/QuizContext";
import { Status } from "../interfaces/Status";

function Loader ()  {
    const {status} = useQuiz()
    return status === Status.LOADING && (
        <div className="loader-container">
            <div className="loader"></div>
            <p>Loading questions...</p>
        </div>
    );
}

export default Loader;