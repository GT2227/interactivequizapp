/**
 * Utility module for loading quiz questions from various sources
 * Handles JSON files and REST API endpoints with error handling
 */

/**
 * Load quiz questions from a JSON file or REST API endpoint
 * @param {string} source - Path to JSON file or API endpoint URL
 * @returns {Promise<Array>} Array of quiz questions
 * @throws {Error} If loading fails or data is invalid
 */
export const loadQuestions = async (source = '/data/questions.json') => {
  try {
    const response = await fetch(source);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Validate data structure
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Questions data must be a non-empty array');
    }

    // Validate each question
    data.forEach((question, index) => {
      validateQuestion(question, index);
    });

    return data;
  } catch (error) {
    console.error('Error loading quiz questions:', error);
    throw new Error(`Failed to load quiz questions from ${source}: ${error.message}`);
  }
};

/**
 * Validate a single question object structure
 * @param {Object} question - Question object to validate
 * @param {number} index - Question index for error reporting
 * @throws {Error} If question structure is invalid
 */
const validateQuestion = (question, index) => {
  const errorPrefix = `Question ${index + 1}:`;

  if (!question.text || typeof question.text !== 'string' || question.text.trim() === '') {
    throw new Error(`${errorPrefix} Missing or invalid "text" property`);
  }

  if (!Array.isArray(question.options) || question.options.length !== 4) {
    throw new Error(
      `${errorPrefix} "options" must be an array with exactly 4 items`
    );
  }

  question.options.forEach((option, optIndex) => {
    if (typeof option !== 'string' || option.trim() === '') {
      throw new Error(
        `${errorPrefix} Option ${optIndex + 1} is missing or not a valid string`
      );
    }
  });

  if (
    typeof question.correctAnswer !== 'number' ||
    question.correctAnswer < 0 ||
    question.correctAnswer > 3
  ) {
    throw new Error(
      `${errorPrefix} "correctAnswer" must be a number between 0 and 3`
    );
  }
};
