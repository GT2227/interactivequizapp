import React from 'react';
import '../../styles/Quiz.css'; // Using Quiz.css for question styles

/**
 * Question Component
 * Displays a single quiz question with multiple-choice options
 *
 * Props:
 * - question: Object with { id, text, options, correctAnswer }
 * - currentNumber: Number indicating current question in the sequence
 * - totalNumber: Total number of questions in the quiz
 * - onSelectAnswer: Callback function when user selects an answer
 * - showFeedback: Boolean indicating whether to show answer feedback
 * - selectedAnswer: Index of the selected answer (null if not answered)
 * - isAnswered: Boolean indicating if question has been answered
 * - onNextQuestion: Callback function for next button
 */
const Question = ({
  question,
  currentNumber,
  totalNumber,
  onSelectAnswer,
  showFeedback,
  selectedAnswer,
  isAnswered,
  onNextQuestion,
}) => {
  // Handle edge cases
  if (!question) {
    return <div className="error-container">Question not found</div>;
  }

  const { text, options, correctAnswer } = question;

  // Validate question data
  if (!text || !Array.isArray(options) || options.length !== 4) {
    return (
      <div className="error-container">
        <div className="error-message">
          <div className="error-title">Invalid Question Data</div>
          <div className="error-details">
            The question data is incomplete or malformed. Please check your questions file.
          </div>
        </div>
      </div>
    );
  }

  /**
   * Determine the CSS class for an option button based on answer state
   * @param {number} optionIndex - Index of the option
   * @returns {string} CSS class name
   */
  const getOptionClass = (optionIndex) => {
    const baseClass = 'option-button';

    if (!showFeedback) {
      // No feedback state - show selected option
      if (selectedAnswer === optionIndex) {
        return `${baseClass} selected`;
      }
      return baseClass;
    }

    // Feedback shown - highlight correct/incorrect
    if (optionIndex === correctAnswer) {
      return `${baseClass} correct`;
    }

    if (optionIndex === selectedAnswer && selectedAnswer !== correctAnswer) {
      return `${baseClass} incorrect`;
    }

    return baseClass;
  };

  return (
    <div className="question-section">
      {/* Question Text */}
      <div className="question-text">{text}</div>

      {/* Answer Options */}
      <div className="options-container">
        {options.map((option, index) => (
          <button
            key={index}
            className={getOptionClass(index)}
            onClick={() => onSelectAnswer(index)}
            disabled={showFeedback} // Disable when feedback is shown
            aria-label={`Option ${index + 1}: ${option}`}
            aria-pressed={selectedAnswer === index}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Feedback Message */}
      {showFeedback && (
        <div
          className={`feedback-message ${selectedAnswer === correctAnswer ? 'correct' : 'incorrect'}`}
          role="alert"
        >
          <span className="icon">
            {selectedAnswer === correctAnswer ? '✓' : '✗'}
          </span>
          <span>
            {selectedAnswer === correctAnswer
              ? 'Correct! Great job!'
              : `Incorrect. The correct answer is: ${options[correctAnswer]}`}
          </span>
        </div>
      )}

      {/* Next Button */}
      <div className="quiz-actions">
        <button
          className="btn-next"
          onClick={onNextQuestion}
          disabled={!showFeedback}
          aria-label={
            currentNumber === totalNumber
              ? 'View Results'
              : `Next Question (${currentNumber} of ${totalNumber})`
          }
        >
          {currentNumber === totalNumber ? 'View Results' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default Question;
