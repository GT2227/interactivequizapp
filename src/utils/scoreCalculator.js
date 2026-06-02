/**
 * Utility module for calculating and formatting quiz scores
 */

/**
 * Calculate quiz results
 * @param {Array<Object>} answers - Array of user answers with structure {questionId, selectedOption, isCorrect}
 * @param {number} totalQuestions - Total number of questions in the quiz
 * @returns {Object} Score statistics including total, percentage, and individual answers
 */
export const calculateScore = (answers, totalQuestions) => {
  if (!Array.isArray(answers) || totalQuestions <= 0) {
    return {
      correct: 0,
      total: totalQuestions,
      percentage: 0,
      answers: [],
    };
  }

  const correct = answers.filter((answer) => answer.isCorrect).length;
  const percentage = totalQuestions > 0 ? Math.round((correct / totalQuestions) * 100) : 0;

  return {
    correct,
    total: totalQuestions,
    percentage,
    answers,
  };
};

/**
 * Format score for display
 * @param {number} correct - Number of correct answers
 * @param {number} total - Total number of questions
 * @returns {Object} Formatted score display object
 */
export const formatScoreDisplay = (correct, total) => {
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

  return {
    text: `${correct} out of ${total}`,
    percentage: `${percentage}%`,
    numeric: percentage,
  };
};

/**
 * Get performance feedback based on score
 * @param {number} percentage - Score as a percentage
 * @returns {Object} Feedback object with message and performance level
 */
export const getPerformanceFeedback = (percentage) => {
  if (percentage === 100) {
    return {
      level: 'excellent',
      message: '🎉 Perfect Score! Outstanding performance!',
      color: '#4CAF50',
    };
  }

  if (percentage >= 80) {
    return {
      level: 'great',
      message: '🌟 Great job! You did very well!',
      color: '#8BC34A',
    };
  }

  if (percentage >= 60) {
    return {
      level: 'good',
      message: '👍 Good effort! Keep it up!',
      color: '#FFC107',
    };
  }

  if (percentage >= 40) {
    return {
      level: 'fair',
      message: '💪 Not bad! Try again to improve!',
      color: '#FF9800',
    };
  }

  return {
    level: 'poor',
    message: '📚 Keep practicing! You\'ll get better!',
    color: '#F44336',
  };
};
