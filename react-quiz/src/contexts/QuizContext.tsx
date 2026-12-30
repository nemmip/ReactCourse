import { createContext, useContext, useEffect, useReducer } from "react";
import { ActionPayloadType, ActionType, type IAction, type IActionWithPayload } from "../interfaces/IAction";
import type { IQuestion } from "../interfaces/IQuestion";
import { Status } from "../interfaces/Status";

const SECONDS_PER_QUESTION = 30

interface IState {
    questions: IQuestion[],
    status: Status,
    index: number,
    answer: number | null,
    points: number,
    highscore: number,
    secondsRemaining: number | null,
}

interface QuizContextType extends IState {
numQuestions:number,
maxPossiblePoints: number
dispatch: React.ActionDispatch<[action: IAction | IActionWithPayload]>
}

const initialState = {
    questions: [] as IQuestion[],
    status: Status.LOADING,
    index: 0,
    answer: null,
    points: 0,
    highscore: 0,
    secondsRemaining: null
}

function reducer(prevState: IState, action: IAction | IActionWithPayload) {
    switch (action.type) {
        case (ActionPayloadType.DATA_RECEIVED):
            return {
                ...prevState,
                questions: action.payload as IQuestion[],
                status: Status.READY,
            }
        case (ActionType.DATA_FAILED):
            return {
                ...prevState,
                status: Status.ERROR
            }
        case (ActionType.START):
            return {
                ...prevState,
                status: Status.ACTIVE,
                secondsRemaining: prevState.questions.length * SECONDS_PER_QUESTION,
            }
        case (ActionPayloadType.NEW_ANSWER):
            {
                const question = prevState.questions.at(prevState.index) as IQuestion;
                return {
                    ...prevState,
                    answer: action.payload as number,
                    points: question.correctOption === action.payload ?
                        prevState.points + question.points : prevState.points,
                }
            }
        case (ActionType.NEXT_QUESTION):
            return {
                ...prevState,
                index: prevState.index + 1,
                answer: null,
            }
        case (ActionType.FINISH):
            return {
                ...prevState,
                status: Status.FINISHED,
                highscore: prevState.points > prevState.highscore ? prevState.points : prevState.highscore,
            }
        case (ActionType.RESTART):
            return {
                ...initialState,
                highscore: prevState.highscore,
                status: Status.READY,
                questions: prevState.questions as IQuestion[],
            }
        case (ActionType.TICK):
            return {
                ...prevState,
                secondsRemaining: prevState.secondsRemaining! - 1,
                status: prevState.secondsRemaining === 0 ? Status.FINISHED : prevState.status,
            }
        default:
            throw new Error('Unknown action type');
    }
}

const QuizContext = createContext<QuizContextType | undefined>(undefined)

const QuizProvider = ({ children }: { children: React.ReactNode }) => {
    const [{ questions, status, index, answer, points, highscore, secondsRemaining }, dispatch] = useReducer(reducer, initialState)
    const numQuestions = questions.length
    const maxPossiblePoints = questions.map(q=> q.points).reduce((previousValue, currentValue)=> previousValue + currentValue, 0)
     useEffect(function () {
        fetch('http://localhost:8000/questions')
            .then(res => res.json())
            .then(data=> dispatch({type: ActionPayloadType.DATA_RECEIVED, payload: data}))
            .catch(() => dispatch({type: ActionType.DATA_FAILED}));
    }, []);
    return <QuizContext.Provider value={{ 
        questions, status, index, answer, points, highscore, secondsRemaining, numQuestions,maxPossiblePoints, dispatch }}>{children}</QuizContext.Provider>
}

const useQuiz = () => {
    const context = useContext(QuizContext)

    if(context === undefined) throw new Error('useQuiz must be used within an QuizProvider')

    return context
}

export {useQuiz, QuizProvider}