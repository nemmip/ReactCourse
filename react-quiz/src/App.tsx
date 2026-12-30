import Header from "./components/Header.tsx";
import Main from "./components/Main.tsx";
import Loader from "./components/Loader.tsx";
import ErrorCmp from "./components/ErrorCmp.tsx";
import StartScreen from "./components/StartScreen.tsx";
import Question from "./components/Question.tsx";
import NextButton from "./components/NextButton.tsx";
import Progress from "./components/Progress.tsx";
import FinishScreen from "./components/FinishScreen.tsx";
import Footer from "./components/Footer.tsx";
import Timer from "./components/Timer.tsx";
import { QuizProvider } from "./contexts/QuizContext.tsx";
import { ActiveQuiz } from "./components/ActiveQuiz.tsx";

function App() {
   

    return (
        <div className='app'>
            <QuizProvider>
            <Header />
            <Main>
                <Loader/>
                <ErrorCmp/>
                <StartScreen/>
               <ActiveQuiz>
                    <Progress />
                    <Question/>
                    <Footer>
                        <Timer/>
                        <NextButton/>
                    </Footer>

                </ActiveQuiz>
                    <FinishScreen/>
            </Main>
            </QuizProvider>
        </div>
    );
}

export default App;