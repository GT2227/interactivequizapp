import React from 'react';
import '../../styles/LevelSelection.css';

/**
 * LevelSelection Component
 * Displays all 10 levels for the user to choose from
 * Only allows selection of Level 1 initially, and unlocks subsequent levels after completion
 *
 * Props:
 * - completedLevels: Array of completed level numbers
 * - onSelectLevel: Callback function to select a level
 */
const LevelSelection = ({ completedLevels, onSelectLevel }) => {
  const levels = Array.from({ length: 10 }, (_, i) => i + 1);

  const canSelectLevel = (level) => {
    // Level 1 is always available
    if (level === 1) return true;
    // Other levels are available if the previous level is completed
    return completedLevels.includes(level - 1);
  };

  const isLevelCompleted = (level) => {
    return completedLevels.includes(level);
  };

  const handleLevelClick = (level) => {
    if (canSelectLevel(level)) {
      onSelectLevel(level);
    }
  };

  return (
    <div className="level-selection-container">
      {/* Header */}
      <div className="level-header">
        <h1 className="level-title">Select Your Level</h1>
        <p className="level-subtitle">Complete all questions correctly to unlock the next level!</p>
      </div>

      {/* Levels Grid */}
      <div className="levels-grid">
        {levels.map((level) => {
          const isCompleted = isLevelCompleted(level);
          const canSelect = canSelectLevel(level);

          return (
            <button
              key={level}
              className={`level-button ${isCompleted ? 'completed' : ''} ${
                !canSelect ? 'disabled' : ''
              } ${canSelect ? 'available' : ''}`}
              onClick={() => handleLevelClick(level)}
              disabled={!canSelect}
              aria-label={
                isCompleted
                  ? `Level ${level} - Completed`
                  : canSelect
                  ? `Level ${level} - Available`
                  : `Level ${level} - Locked`
              }
            >
              <div className="level-number">{level}</div>
              <div className="level-status">
                {isCompleted && <span className="status-badge">✓ Completed</span>}
                {!isCompleted && canSelect && <span className="status-badge available">🎮 Play</span>}
                {!canSelect && <span className="status-badge locked">🔒 Locked</span>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Info Section */}
      <div className="level-info">
        <h2>How it works:</h2>
        <ul>
          <li>Start with <strong>Level 1</strong> - 10 general knowledge questions</li>
          <li>Answer <strong>all questions correctly</strong> to pass a level</li>
          <li>Unlock the next level after passing</li>
          <li>Progress through all 10 levels!</li>
        </ul>
      </div>
    </div>
  );
};

export default LevelSelection;
