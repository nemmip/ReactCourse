import Options from "./Options.tsx";
import { useQuiz } from "../contexts/QuizContext.tsx";


function Question() {
    const {questions, index} = useQuiz()
    const question = questions[index]
    return (
        <div>
            <h4>{question.question}</h4>
            <Options/>
        </div>
    );
}

export default Question;