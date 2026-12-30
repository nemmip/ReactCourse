import { useQuiz } from "../contexts/QuizContext"
import { Status } from "../interfaces/Status"

export const ActiveQuiz = ({ children }: { children: React.ReactNode }) => {
    const { status } = useQuiz()
    return status === Status.ACTIVE && children
}