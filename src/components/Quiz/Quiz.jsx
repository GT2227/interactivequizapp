import React from 'react';
import Question from '../Question/Question';
import '../../styles/Quiz.css'; // Component-specific styles

/**
 * Quiz Component
 * Main container for the quiz experience
 * Handles quiz state, progress tracking, and question rendering
 *
 * Props:
 * - quizState: Object containing all quiz state from useQuiz hook
 * - currentLevel: Current level number being played
 */
const Quiz = ({
  questions,
  currentQuestion,
  currentQuestionIndex,
  showFeedback,
  selectedAnswer,
  quizStatus,
  progress,
  selectAnswer,
  nextQuestion,
  currentLevel,
}) => {
  // Render loading state
  if (quizStatus === 'loading') {
    return (
      <div className="quiz-container">
        <div className="loading-container">
          <div className="loading-spinner" aria-hidden="true"></div>
          <p className="loading-text">Loading quiz questions...</p>
        </div>
      </div>
    );
  }

  // Render error state
  if (quizStatus === 'error') {
    return (
      <div className="quiz-container">
        <div className="error-container">
          <div className="error-message">
            <div className="error-title">⚠️ Unable to Load Quiz</div>
            <div className="error-details">
              Failed to load quiz questions. Please check that the questions.json file exists and
              contains valid data, or verify your API endpoint is accessible.
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render quiz in progress
  if (quizStatus === 'in-progress' && currentQuestion) {
    return (
      <div className="quiz-container">
        {/* Quiz Header */}
        <div className="quiz-header">
          <div className="quiz-header-top">
            <h1 className="quiz-title">Interactive Quiz</h1>
            {currentLevel && <span className="level-badge">Level {currentLevel}</span>}
          </div>
          <p className="quiz-subtitle">Test your knowledge!</p>
        </div>

        {/* Progress Bar */}
        <div className="progress-section">
          <div className="progress-info">
            <span>Question {progress.current} of {progress.total}</span>
            <span>{Math.round(progress.percentage)}%</span>
          </div>
          <div className="progress-bar-container">
            <div 
              className="progress-bar"
              style={{ '--progress-percentage': `${progress.percentage}%` }}
              role="progressbar"
              aria-valuenow={progress.current}
              aria-valuemin="1"
              aria-valuemax={progress.total}
              aria-label={`Quiz progress: ${progress.current} of ${progress.total} questions completed`}
            ></div>
          </div>
        </div>

        {/* Question Component */}
        <Question
          question={currentQuestion}
          currentNumber={progress.current}
          totalNumber={progress.total}
          onSelectAnswer={selectAnswer}
          showFeedback={showFeedback}
          selectedAnswer={selectedAnswer}
          isAnswered={showFeedback}
          onNextQuestion={nextQuestion}
        />
      </div>
    );
  }

  // Default fallback
  return (
    <div className="quiz-container">
      <div className="error-container">
        <div className="error-message">
          <div className="error-title">Unexpected Error</div>
          <div className="error-details">
            The quiz encountered an unexpected state. Please refresh the page to try again.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
