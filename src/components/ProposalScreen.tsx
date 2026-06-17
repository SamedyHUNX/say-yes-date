import React, { useState } from 'react';
import datingHearts from '../assets/dating_hearts.png';

interface ProposalScreenProps {
  onYes: () => void;
  onGoToDashboard: () => void;
  hasSubmissions: boolean;
}

export const ProposalScreen: React.FC<ProposalScreenProps> = ({
  onYes,
  onGoToDashboard,
  hasSubmissions
}) => {
  const [noPosition, setNoPosition] = useState<{ x: number; y: number } | null>(null);
  const [escapeCount, setEscapeCount] = useState(0);

  const handleNoHover = () => {
    const padX = 100;
    const padY = 50;
    
    let newX = Math.random() * (window.innerWidth - padX * 2) + padX;
    let newY = Math.random() * (window.innerHeight - padY * 2) + padY;

    // Ensure the button jumps a substantial distance from its current position
    if (noPosition) {
      let limit = 0;
      while (
        Math.abs(newX - noPosition.x) < 250 &&
        Math.abs(newY - noPosition.y) < 180 &&
        limit < 10
      ) {
        newX = Math.random() * (window.innerWidth - padX * 2) + padX;
        newY = Math.random() * (window.innerHeight - padY * 2) + padY;
        limit++;
      }
    }

    setNoPosition({ x: newX, y: newY });
    setEscapeCount((prev) => prev + 1);
  };

  const getNoMessage = () => {
    if (escapeCount === 0) return 'No';
    if (escapeCount < 3) return 'Wait, no! 😮';
    if (escapeCount < 6) return 'Wrong button! 😜';
    if (escapeCount < 10) return 'Try again! 😏';
    if (escapeCount < 15) return 'Almost had it! 🏃‍♀️';
    return 'Just say Yes! ❤️';
  };

  return (
    <div className="card-container">
      {hasSubmissions && (
        <button className="dashboard-trigger" onClick={onGoToDashboard} title="View Response Dashboard">
          ⚙️
        </button>
      )}

      <div className="proposal-card glass-card">
        <div className="image-container">
          <img src={datingHearts} alt="Dating Hearts" className="hearts-img" />
        </div>
        <h1 className="proposal-title font-romantic" onDoubleClick={onGoToDashboard} style={{ cursor: 'pointer' }} title="Double-click to open dashboard">
          Will you go on a date with me?
        </h1>
        <p className="proposal-subtitle">I promise it will be filled with food, smiles, and laughter! ✨</p>
        
        <div className="buttons-container">
          <button className="btn-yes pulse-animation" onClick={onYes}>
            Yes! 😍
          </button>
          
          {/* Normal static No button - renders only if it hasn't escaped yet */}
          {!noPosition && (
            <button
              className="btn-no"
              onMouseEnter={handleNoHover}
              onTouchStart={(e) => {
                e.preventDefault();
                handleNoHover();
              }}
              onClick={(e) => {
                e.preventDefault();
                handleNoHover();
              }}
            >
              No
            </button>
          )}
        </div>

        {escapeCount > 0 && (
          <p className="escape-hint">
            You've tried to decline {escapeCount} {escapeCount === 1 ? 'time' : 'times'}... just click Yes! 💖
          </p>
        )}
      </div>

      {/* Escaped No button - rendered outside the glass-card to avoid container filter clip */}
      {noPosition && (
        <button
          className="btn-no escaped"
          style={{
            position: 'fixed',
            left: `${noPosition.x}px`,
            top: `${noPosition.y}px`,
            zIndex: 999999,
          }}
          onMouseEnter={handleNoHover}
          onTouchStart={(e) => {
            e.preventDefault();
            handleNoHover();
          }}
          onClick={(e) => {
            e.preventDefault();
            handleNoHover();
          }}
        >
          {getNoMessage()}
        </button>
      )}
    </div>
  );
};
