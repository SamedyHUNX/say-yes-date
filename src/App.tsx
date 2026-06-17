import { useState, useEffect } from 'react';
import './App.css';
import { FloatingHearts } from './components/FloatingHearts';
import { ProposalScreen } from './components/ProposalScreen';
import { DetailsForm } from './components/DetailsForm';
import type { DateSubmission } from './components/DetailsForm';
import { ConfirmationScreen } from './components/ConfirmationScreen';
import { Dashboard } from './components/Dashboard';

type ScreenState = 'PROPOSAL' | 'FORM' | 'CONFIRMATION' | 'DASHBOARD';

function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('PROPOSAL');
  const [submissions, setSubmissions] = useState<DateSubmission[]>([]);
  const [activeSubmission, setActiveSubmission] = useState<DateSubmission | null>(null);

  // Load submissions from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('date_proposals');
    if (saved) {
      try {
        setSubmissions(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing saved submissions:', e);
      }
    }
  }, []);

  // Save submissions to localStorage when state changes
  const saveSubmissions = (newSubmissions: DateSubmission[]) => {
    setSubmissions(newSubmissions);
    localStorage.setItem('date_proposals', JSON.stringify(newSubmissions));
  };

  const handleYes = () => {
    setCurrentScreen('FORM');
  };

  const handleFormSubmit = async (formData: Omit<DateSubmission, 'id' | 'createdAt'>) => {
    const newSubmission: DateSubmission = {
      ...formData,
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
    };

    // Send email using FormSubmit API (using secure token to hide email address)
    try {
      const response = await fetch("https://formsubmit.co/ajax/a846f2c1bd4f35c181dd12cafa113564", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `💖 Date Proposal Response from ${newSubmission.name}! 💖`,
          _captcha: "false",
          Name: newSubmission.name,
          Location: newSubmission.location,
          Day: newSubmission.day,
          Time: newSubmission.timeOfDay,
          Vibe: newSubmission.vibe,
          Treat: newSubmission.treat,
          Notes: newSubmission.notes || "None",
        })
      });

      if (!response.ok) {
        throw new Error('FormSubmit returned error status');
      }
    } catch (err) {
      console.error("Failed to send email notification:", err);
      throw err; // Throw to show error on details form
    }

    const updated = [newSubmission, ...submissions];
    saveSubmissions(updated);
    setActiveSubmission(newSubmission);
    setCurrentScreen('CONFIRMATION');
  };

  const handleDeleteSubmission = (id: string) => {
    if (window.confirm('Are you sure you want to delete this response? 😢')) {
      const updated = submissions.filter((s) => s.id !== id);
      saveSubmissions(updated);
    }
  };

  const handleClearAll = () => {
    if (
      window.confirm(
        'Are you sure you want to delete all responses? This cannot be undone. 🛑'
      )
    ) {
      saveSubmissions([]);
    }
  };

  const handleReset = () => {
    setActiveSubmission(null);
    setCurrentScreen('PROPOSAL');
  };

  return (
    <>
      <FloatingHearts />
      
      {currentScreen === 'PROPOSAL' && (
        <ProposalScreen
          onYes={handleYes}
          onGoToDashboard={() => setCurrentScreen('DASHBOARD')}
          hasSubmissions={submissions.length > 0}
        />
      )}

      {currentScreen === 'FORM' && (
        <DetailsForm
          onSubmit={handleFormSubmit}
          onBack={() => setCurrentScreen('PROPOSAL')}
        />
      )}

      {currentScreen === 'CONFIRMATION' && activeSubmission && (
        <ConfirmationScreen
          submission={activeSubmission}
          onReset={handleReset}
        />
      )}

      {currentScreen === 'DASHBOARD' && (
        <Dashboard
          submissions={submissions}
          onDelete={handleDeleteSubmission}
          onClearAll={handleClearAll}
          onBack={() => setCurrentScreen('PROPOSAL')}
        />
      )}
    </>
  );
}

export default App;
