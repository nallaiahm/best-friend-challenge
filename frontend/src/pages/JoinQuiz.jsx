import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { joinQuiz, extractErrorMessage } from '../services/api.js';
import { saveSession } from '../services/session.js';
import '../styles/JoinQuiz.css';

function JoinQuiz() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [guestName, setGuestName] = useState('');
  const [roomCode, setRoomCode] = useState(searchParams.get('room') || '');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!guestName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!roomCode.trim()) {
      setError('Please enter the room code your friend shared with you.');
      return;
    }

    setIsSubmitting(true);
    try {
      const normalizedCode = roomCode.trim().toUpperCase();
      const response = await joinQuiz({ roomCode: normalizedCode, guestName });
      saveSession({
        roomCode: response.roomCode,
        playerId: response.playerId,
        role: response.role,
        name: guestName.trim(),
      });
      navigate(`/quiz/${response.roomCode}`);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container join-quiz-page">
      <div className="text-center">
        <h1>
          Join a <span className="gradient-text">Quiz</span>
        </h1>
        <p>Enter the room code your best friend shared with you.</p>
      </div>

      <ErrorMessage message={error} />

      <form className="card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="guest-name">
            Your name
          </label>
          <input
            id="guest-name"
            type="text"
            className="form-input"
            placeholder="e.g. Arjun"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            maxLength={40}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="room-code">
            Room code
          </label>
          <input
            id="room-code"
            type="text"
            className="form-input room-code-input"
            placeholder="e.g. AB12CD"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
            maxLength={6}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary btn-large btn-block"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Joining...' : '🎮 Join Quiz'}
        </button>
      </form>
    </div>
  );
}

export default JoinQuiz;
