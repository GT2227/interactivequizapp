import React from 'react';
import { formatScoreDisplay, getPerformanceFeedback } from '../../utils/scoreCalculator';
import '../../styles/Results.css'; // Component-specific styles

/**
 * Results Component
 * Displays final quiz score, performance feedback, and detailed breakdown
 *
 * Props:
 * - score: Object containing { correct, total, percentage, answers }
 * - questions: Array of all quiz questions
 * - onRestart: Callback function to restart the quiz
 * - currentLevel: Current level number
 * - completedLevels: Array of completed level numbers
 */
const Results = ({ score, questions, onRestart, currentLevel, completedLevels }) => {
  // Handle edge cases
  if (!score || typeof score.correct !== 'number' || typeof score.total !== 'number') {
    return (
      <div className="results-container">
        <div className="error-container">
          <div className="error-message">
            <div className="error-title">Invalid Results Data</div>
          </div>
        </div>
      </div>
    );
  }

  const scoreDisplay = formatScoreDisplay(score.correct, score.total);
  const feedback = getPerformanceFeedback(scoreDisplay.numeric);

  /**
   * Get the answer status (correct/incorrect) for styling
   */
  const getAnswerStatus = (answer) => {
    return answer.isCorrect ? 'correct' : 'incorrect';
  };

  return (
    <div className="results-container">
      {/* Results Header */}
      <div className="results-header">
        <h1 className="results-title">Quiz Complete!</h1>
      </div>

      {/* Score Circle */}
      <div className={`score-circle ${feedback.level}`} role="img" aria-label={`Score: ${scoreDisplay.percentage}`}>
        <div>{scoreDisplay.numeric}</div>
        <div className="score-percentage">%</div>
      </div>

      {/* Score Details */}
      <div className="score-details">
        <div className="score-text">{scoreDisplay.text}</div>
        <div className="score-breakdown">
          You answered <strong>{score.correct}</strong> out of <strong>{score.total}</strong> questions
          correctly, achieving a score of <strong>{scoreDisplay.percentage}</strong>.
        </div>
      </div>

      {/* Performance Feedback */}
      <div className="performance-feedback">
        <div className="feedback-emoji">
          {feedback.level === 'excellent' && '🎉'}
          {feedback.level === 'great' && '🌟'}
          {feedback.level === 'good' && '👍'}
          {feedback.level === 'fair' && '💪'}
          {feedback.level === 'poor' && '📚'}
        </div>
        <div className="feedback-text">{feedback.message}</div>
      </div>

      {/* Results Breakdown */}
      {score.answers && score.answers.length > 0 && (
        <div className="results-breakdown">
          <div className="breakdown-title">Answer Breakdown</div>
          {score.answers.map((answer, index) => (
            <div key={index} className={`breakdown-item ${getAnswerStatus(answer)}`}>
              <div className="item-question">
                Q{index + 1}: {answer.question}
              </div>
              <div className="item-answer">
                <span className={`answer-label ${getAnswerStatus(answer)}`}>
                  {answer.isCorrect ? 'Correct' : 'Incorrect'}
                </span>
                <br />
                <strong>Your answer:</strong> {answer.question && questions[index] 
                  ? questions[index].options[answer.selectedOption] 
                  : 'N/A'}
                {!answer.isCorrect && (
                  <>
                    <br />
                    <strong>Correct answer:</strong>{' '}
                    {answer.question && questions[index]
                      ? questions[index].options[answer.correctOption]
                      : 'N/A'}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="results-actions">
        {/* Check if all answers are correct and if there's a next level */}
        {score.correct === score.total && currentLevel < 10 && (
          <button className="btn-next-level" onClick={onRestart} aria-label="Continue to next level">
            🎯 Next Level
          </button>
        )}
        <button className="btn-restart" onClick={onRestart} aria-label="Restart the quiz">
          Take Quiz Again
        </button>
      </div>
    </div>
  );
};

export default Results;
