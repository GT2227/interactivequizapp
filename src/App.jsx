import React, { useEffect } from 'react';
import Quiz from './components/Quiz/Quiz';
import Results from './components/Results/Results';
import LevelSelection from './components/LevelSelection/LevelSelection';
import { useQuiz } from './hooks/useQuiz';
import './styles/global.css';

/**
 * Main App Component
 * Orchestrates the quiz application flow:
 * - Level selection
 * - Quiz in progress → in-progress state
 * - Quiz completed → results state
 * - Restart functionality → resets to level selection
 *
 * The questions source can be configured here:
 * - Local JSON: '/data/questions.json' (default)
 * - Remote API: 'https://api.example.com/questions'
 */
function App() {
  // Configuration: Change the path/URL to load questions from a different source
  const QUESTIONS_SOURCE = '/data/questions.json';

  // Initialize quiz hook with questions source
  const quizState = useQuiz(QUESTIONS_SOURCE);

  // Load questions on component mount
  useEffect(() => {
    quizState.initializeQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [QUESTIONS_SOURCE]); // Only re-initialize if the questions source changes

  return (
    <div className="app">
      <header className="sr-only">
        <h1>Interactive Quiz Application</h1>
      </header>

      <main role="main">
        {/* Render Level Selection */}
        {quizState.quizStatus === 'level-selection' && (
          <LevelSelection
            completedLevels={quizState.completedLevels}
            onSelectLevel={quizState.selectLevel}
          />
        )}

        {/* Render Quiz Component while quiz is in progress */}
        {quizState.quizStatus === 'in-progress' && (
          <Quiz
            questions={quizState.questions}
            currentQuestion={quizState.currentQuestion}
            currentQuestionIndex={quizState.currentQuestionIndex}
            showFeedback={quizState.showFeedback}
            selectedAnswer={quizState.selectedAnswer}
            quizStatus={quizState.quizStatus}
            progress={quizState.progress}
            selectAnswer={quizState.selectAnswer}
            nextQuestion={quizState.nextQuestion}
            currentLevel={quizState.currentLevel}
          />
        )}

        {/* Render Loading State */}
        {quizState.quizStatus === 'loading' && (
          <Quiz
            questions={quizState.questions}
            currentQuestion={quizState.currentQuestion}
            currentQuestionIndex={quizState.currentQuestionIndex}
            showFeedback={quizState.showFeedback}
            selectedAnswer={quizState.selectedAnswer}
            quizStatus={quizState.quizStatus}
            progress={quizState.progress}
            selectAnswer={quizState.selectAnswer}
            nextQuestion={quizState.nextQuestion}
            currentLevel={quizState.currentLevel}
          />
        )}

        {/* Render Error State */}
        {quizState.quizStatus === 'error' && (
          <Quiz
            questions={quizState.questions}
            currentQuestion={quizState.currentQuestion}
            currentQuestionIndex={quizState.currentQuestionIndex}
            showFeedback={quizState.showFeedback}
            selectedAnswer={quizState.selectedAnswer}
            quizStatus={quizState.quizStatus}
            progress={quizState.progress}
            selectAnswer={quizState.selectAnswer}
            nextQuestion={quizState.nextQuestion}
            currentLevel={quizState.currentLevel}
          />
        )}

        {/* Render Results Component when quiz is completed */}
        {quizState.quizStatus === 'completed' && quizState.score && (
          <Results
            score={quizState.score}
            questions={quizState.questions}
            onRestart={quizState.resetQuiz}
            currentLevel={quizState.currentLevel}
            completedLevels={quizState.completedLevels}
          />
        )}
      </main>
    </div>
  );
}

export default App;
