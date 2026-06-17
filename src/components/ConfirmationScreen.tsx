import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { DateSubmission } from './DetailsForm';

interface ConfirmationScreenProps {
  submission: DateSubmission;
  onReset: () => void;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({ submission, onReset }) => {
  useEffect(() => {
    // Run canvas-confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4d8d', '#aa3bff', '#ff8da1', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4d8d', '#aa3bff', '#ff8da1', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);

  const handleDownload = () => {
    const textContent = `
💖 OFFICIAL DATE INVITATION 💖
-----------------------------------------
It's a Date!

Planner: ${submission.name}
Location: ${submission.location}
Preferred Day: ${submission.day}
Preferred Time: ${submission.timeOfDay}
Vibe: ${submission.vibe}
Treat: ${submission.treat}
${submission.notes ? `Special Notes: ${submission.notes}\n` : ''}
-----------------------------------------
Locked in at: ${new Date(submission.createdAt).toLocaleString()}
Can't wait to see you! 🥰
    `;

    const blob = new Blob([textContent.trim()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `date-invitation-${submission.name.toLowerCase().replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card-container">
      <div className="confirmation-card glass-card">
        <div className="celebration-icon">🎉💖</div>
        <h2 className="confirm-title font-romantic">It's a Date!</h2>
        <p className="confirm-subtitle">
          Your response has been saved! Here is your official date invitation:
        </p>

        <div className="ticket-card">
          <div className="ticket-decor-top"></div>
          <div className="ticket-header">
            <h3>Date Invite</h3>
          </div>
          <div className="ticket-body">
            <div className="ticket-row">
              <span className="ticket-label">Who:</span>
              <span className="ticket-val">{submission.name}</span>
            </div>
            <div className="ticket-row">
              <span className="ticket-label">Where:</span>
              <span className="ticket-val">{submission.location}</span>
            </div>
            <div className="ticket-row">
              <span className="ticket-label">Day:</span>
              <span className="ticket-val">{submission.day}</span>
            </div>
            <div className="ticket-row">
              <span className="ticket-label">Time:</span>
              <span className="ticket-val">{submission.timeOfDay}</span>
            </div>
            <div className="ticket-row">
              <span className="ticket-label">Vibe:</span>
              <span className="ticket-val">{submission.vibe}</span>
            </div>
            <div className="ticket-row">
              <span className="ticket-label">Treat:</span>
              <span className="ticket-val">{submission.treat}</span>
            </div>
            {submission.notes && (
              <div className="ticket-row notes-row">
                <span className="ticket-label">Notes:</span>
                <span className="ticket-val italic font-small">"{submission.notes}"</span>
              </div>
            )}
          </div>
          <div className="ticket-decor-bottom"></div>
        </div>

        <div className="confirmation-actions">
          <button className="btn-download pulse-animation" onClick={handleDownload}>
            Download Invitation Card 💌
          </button>
          <button className="btn-restart" onClick={onReset}>
            Start Over
          </button>
        </div>
      </div>
    </div>
  );
};
