import React from 'react';
import type { DateSubmission } from './DetailsForm';

interface DashboardProps {
  submissions: DateSubmission[];
  onDelete: (id: string) => void;
  onClearAll: () => void;
  onBack: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  submissions,
  onDelete,
  onClearAll,
  onBack,
}) => {
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(submissions, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `date-submissions-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card-container max-w-4xl">
      <div className="dashboard-card glass-card">
        <button className="btn-back" onClick={onBack}>
          ← Home
        </button>

        <h2 className="dashboard-title font-romantic">Responses Dashboard 📊</h2>
        <p className="dashboard-subtitle">
          Here are all the times she said YES! Click on the gear icon on the home screen to access this dashboard.
        </p>

        {submissions.length === 0 ? (
          <div className="no-submissions">
            <p>No date submissions found yet. Time to share the proposal! 💌</p>
          </div>
        ) : (
          <>
            <div className="dashboard-actions">
              <button className="btn-export" onClick={handleExportJSON}>
                Export all as JSON 📥
              </button>
              <button className="btn-clear" onClick={onClearAll}>
                Clear All Data 🗑️
              </button>
            </div>

            <div className="submissions-list">
              {submissions.map((item) => (
                <div key={item.id} className="submission-item">
                  <div className="submission-header">
                    <span className="submission-name">{item.name} 💖</span>
                    <span className="submission-time font-small text-muted">
                      Saved: {formatDate(item.createdAt)}
                    </span>
                  </div>
                  <div className="submission-details">
                    <div>
                      <strong>Location:</strong> {item.location}
                    </div>
                    <div>
                      <strong>Day Preferred:</strong> {item.day}
                    </div>
                    <div>
                      <strong>Time Preferred:</strong> {item.timeOfDay}
                    </div>
                    <div>
                      <strong>Vibe Choice:</strong> {item.vibe}
                    </div>
                    <div>
                      <strong>Favorite Treat:</strong> {item.treat}
                    </div>
                    {item.notes && (
                      <div className="submission-notes">
                        <strong>Notes:</strong> "{item.notes}"
                      </div>
                    )}
                  </div>
                  <button
                    className="btn-delete-item"
                    onClick={() => onDelete(item.id)}
                    title="Delete response"
                  >
                    Delete ❌
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
