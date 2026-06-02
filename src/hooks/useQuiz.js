import { useState, useCallback } from 'react';
import { loadQuestions } from '../utils/quizLoader';
import { calculateScore } from '../utils/scoreCalculator';

/**
 * Custom hook to manage quiz state and logic
 * Handles loading questions, tracking user answers, and calculating scores
 * @param {string} questionsSource - Path to questions JSON or API endpoint
 * @returns {Object} Quiz state and handler functions
 */
export const useQuiz = (questionsSource = '/data/questions.json') => {
  const [allQuestions, setAllQuestions] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [currentLevel, setCurrentLevel] = useState(null); // null means level selection screen
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizStatus, setQuizStatus] = useState('loading'); // 'loading', 'level-selection', 'in-progress', 'completed'
  const [error, setError] = useState(null);
  const [score, setScore] = useState(null);
  const [completedLevels, setCompletedLevels] = useState([]);

  /**
   * Initialize quiz by loading questions
   */
  const initializeQuiz = useCallback(async () => {
    try {
      setQuizStatus('loading');
      setError(null);
      const loadedQuestions = await loadQuestions(questionsSource);
      setAllQuestions(loadedQuestions);
      setQuizStatus('level-selection');
      setCurrentLevel(null);
      setCurrentQuestionIndex(0);
      setUserAnswers([]);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } catch (err) {
      setError(err.message);
      setQuizStatus('error');
    }
  }, [questionsSource]);

  /**
   * Start quiz for a specific level
   * @param {number} level - Level number (1-10)
   */
  const selectLevel = useCallback((level) => {
    const levelQuestions = allQuestions.filter(q => q.level === level);
    if (levelQuestions.length > 0) {
      setCurrentLevel(level);
      setQuestions(levelQuestions);
      setQuizStatus('in-progress');
      setCurrentQuestionIndex(0);
      setUserAnswers([]);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  }, [allQuestions]);

  /**
   * Handle answer selection and show feedback
   * @param {number} optionIndex - Index of selected answer (0-3)
   */
  const selectAnswer = useCallback(
    (optionIndex) => {
      if (showFeedback) return; // Prevent multiple selections

      const currentQuestion = questions[currentQuestionIndex];
      const isCorrect = optionIndex === currentQuestion.correctAnswer;

      setSelectedAnswer(optionIndex);
      setShowFeedback(true);

      // Record the answer
      const newAnswer = {
        questionId: currentQuestion.id,
        selectedOption: optionIndex,
        correctOption: currentQuestion.correctAnswer,
        isCorrect,
        question: currentQuestion.text,
      };

      setUserAnswers((prev) => [...prev, newAnswer]);
    },
    [currentQuestionIndex, questions, showFeedback]
  );

  /**
   * Move to next question or complete quiz
   */
  const nextQuestion = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      // Quiz completed - calculate final score
      const finalScore = calculateScore(userAnswers, questions.length);
      setScore(finalScore);
      setQuizStatus('completed');
      
      // Check if all answers are correct to unlock next level
      const allCorrect = userAnswers.every(answer => answer.isCorrect);
      if (allCorrect && currentLevel) {
        setCompletedLevels((prev) => {
          if (!prev.includes(currentLevel)) {
            return [...prev, currentLevel];
          }
          return prev;
        });
      }
    }
  }, [currentQuestionIndex, questions.length, userAnswers, currentLevel]);

  /**
   * Reset quiz to initial state
   */
  const resetQuiz = useCallback(() => {
    setCurrentLevel(null);
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setShowFeedback(false);
    setSelectedAnswer(null);
    setQuizStatus('level-selection');
    setScore(null);
    setError(null);
  }, []);

  const currentQuestion = questions[currentQuestionIndex] || null;
  const progress = {
    current: currentQuestionIndex + 1,
    total: questions.length,
    percentage: questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0,
  };

  return {
    // State
    allQuestions,
    questions,
    currentQuestion,
    currentQuestionIndex,
    userAnswers,
    showFeedback,
    selectedAnswer,
    quizStatus,
    error,
    score,
    progress,
    currentLevel,
    completedLevels,

    // Methods
    initializeQuiz,
    selectLevel,
    selectAnswer,
    nextQuestion,
    resetQuiz,
  };
};
