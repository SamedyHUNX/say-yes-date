import React, { useState } from 'react';

export interface DateSubmission {
  id: string;
  name: string;
  day: string;
  timeOfDay: string;
  location: string;
  vibe: string;
  treat: string;
  notes: string;
  createdAt: string;
}

interface DetailsFormProps {
  onSubmit: (data: Omit<DateSubmission, 'id' | 'createdAt'>) => Promise<void> | void;
  onBack: () => void;
}

const DAYS = [
  { value: 'friday', label: 'Friday 🗓️' },
  { value: 'saturday', label: 'Saturday 🗓️' },
  { value: 'sunday', label: 'Sunday 🗓️' },
  { value: 'weekday', label: 'Weekday Evening 🗓️' },
];

const TIMES = [
  { value: 'brunch', label: 'Brunch / Lunch ☀️' },
  { value: 'coffee', label: 'Afternoon Coffee ☕' },
  { value: 'dinner', label: 'Dinner 🌙' },
  { value: 'drinks', label: 'Late Night Drinks 🍷' },
];

const CITIES = [
  { value: 'sydney', label: 'Sydney 🌉' },
  { value: 'melbourne', label: 'Melbourne 🎨' },
  { value: 'brisbane', label: 'Brisbane ☀️' },
  { value: 'adelaide', label: 'Adelaide 🍷' },
  { value: 'perth', label: 'Perth 🏖️' },
  { value: 'canberra', label: 'Canberra 🏛️' },
  { value: 'hobart', label: 'Hobart 🏔️' },
  { value: 'darwin', label: 'Darwin 🐊' },
];

const DATE_VIBES = [
  { id: 'dinner', label: 'Cozy Dinner & Drinks 🍷', desc: 'Candlelight, warm conversations, and good wine.' },
  { id: 'coffee', label: 'Coffee & Bookstore Walk ☕', desc: 'Relaxed vibes, exploring books, and casual strolls.' },
  { id: 'adventure', label: 'Amusement Park / Theme Park 🎡', desc: 'Rides, games, popcorn, and high-energy fun!' },
  { id: 'surprise', label: 'Surprise Me! ✨', desc: 'Leave it all to me. You just show up looking fabulous.' },
];

const TREATS = [
  { value: 'sushi', label: 'Sushi 🍣' },
  { value: 'pasta', label: 'Italian/Pasta 🍝' },
  { value: 'ice-cream', label: 'Desserts & Ice Cream 🍦' },
  { value: 'tacos', label: 'Tacos & Margaritas 🌮' },
  { value: 'other', label: 'Anything! I\'m not picky 😋' },
];

export const DetailsForm: React.FC<DetailsFormProps> = ({ onSubmit, onBack }) => {
  const [name, setName] = useState('');
  const [day, setDay] = useState('saturday');
  const [timeOfDay, setTimeOfDay] = useState('dinner');
  const [location, setLocation] = useState('sydney');
  const [vibe, setVibe] = useState('dinner');
  const [treat, setTreat] = useState('sushi');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please fill in your name!');
      return;
    }
    setError('');
    setIsSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        day: DAYS.find((d) => d.value === day)?.label || day,
        timeOfDay: TIMES.find((t) => t.value === timeOfDay)?.label || timeOfDay,
        location: CITIES.find((c) => c.value === location)?.label || location,
        vibe: DATE_VIBES.find((v) => v.id === vibe)?.label || vibe,
        treat: TREATS.find((t) => t.value === treat)?.label || treat,
        notes: notes.trim(),
      });
    } catch (err) {
      console.error('Submit error:', err);
      setError('Failed to send date invite. Please try again! 😢');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="card-container">
      <div className="form-card glass-card">
        <button className="btn-back" onClick={onBack} disabled={isSubmitting}>
          ← Back
        </button>

        <h2 className="form-title font-romantic">Plan Our Perfect Date 🗓️</h2>
        <p className="form-subtitle">Let me know your preferences, and I'll make it happen!</p>

        <form onSubmit={handleSubmit} className="date-form">
          {error && <div className="form-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="name" className="form-label">
              What is your name?
            </label>
            <input
              type="text"
              id="name"
              className="form-input"
              placeholder="e.g. Sarah 💖"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location" className="form-label">
              Where in Australia? 🇦🇺
            </label>
            <select
              id="location"
              className="form-input form-select"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              disabled={isSubmitting}
            >
              {CITIES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="day" className="form-label">
              Preferred Day?
            </label>
            <select
              id="day"
              className="form-input form-select"
              value={day}
              onChange={(e) => setDay(e.target.value)}
              disabled={isSubmitting}
            >
              {DAYS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="timeOfDay" className="form-label">
              Preferred Time?
            </label>
            <select
              id="timeOfDay"
              className="form-input form-select"
              value={timeOfDay}
              onChange={(e) => setTimeOfDay(e.target.value)}
              disabled={isSubmitting}
            >
              {TIMES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Choose the Date Vibe:</label>
            <div className="vibe-grid">
              {DATE_VIBES.map((item) => (
                <div
                  key={item.id}
                  className={`vibe-card ${vibe === item.id ? 'active' : ''} ${isSubmitting ? 'disabled' : ''}`}
                  onClick={() => !isSubmitting && setVibe(item.id)}
                >
                  <div className="vibe-card-title">{item.label}</div>
                  <div className="vibe-card-desc">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="treat" className="form-label">
              Favorite Treat?
            </label>
            <select
              id="treat"
              className="form-input form-select"
              value={treat}
              onChange={(e) => setTreat(e.target.value)}
              disabled={isSubmitting}
            >
              {TREATS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="notes" className="form-label">
              Any allergies, preferences, or special requests? (Optional)
            </label>
            <textarea
              id="notes"
              className="form-input form-textarea"
              placeholder="e.g. No seafood, or I love stargazing! ⭐️"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              disabled={isSubmitting}
              rows={3}
            />
          </div>

          <button type="submit" className="btn-submit pulse-animation" disabled={isSubmitting}>
            {isSubmitting ? 'Sending Invite... 💌' : 'Lock it in! 💖'}
          </button>
        </form>
      </div>
    </div>
  );
};
