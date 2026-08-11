import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { getResult, extractErrorMessage } from '../services/api.js';
import { getSession, clearSession } from '../services/session.js';
import '../styles/Result.css';

const POLL_INTERVAL_MS = 2500;
const OPTION_LABELS = ['A', 'B', 'C', 'D'];

function Result() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const session = getSession();

  const [results, setResults] = useState(null);
  const [waitingMessage, setWaitingMessage] = useState('Waiting for your friend to finish...');
  const [error, setError] = useState('');
  const pollRef = useRef(null);

  useEffect(() => {
    let isMounted = true;

    const poll = async () => {
      try {
        const data = await getResult(roomCode);
        if (!isMounted) return;

        if (data.completed) {
          setResults(data.results);
          clearInterval(pollRef.current);
        } else if (data.message) {
          setWaitingMessage(data.message);
        }
        setError('');
      } catch (err) {
        if (isMounted) setError(extractErrorMessage(err));
      }
    };

    poll();
    pollRef.current = setInterval(poll, POLL_INTERVAL_MS);

    return () => {
      isMounted = false;
      clearInterval(pollRef.current);
    };
  }, [roomCode]);

  const handlePlayAgain = () => {
    clearSession();
    navigate('/');
  };

  if (error && !results) {
    return (
      <div className="page-container">
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (!results) {
    return (
      <div className="page-container">
        <div className="card text-center result-waiting-card">
          <div className="result-waiting-emoji">🤔</div>
          <h2>Quiz complete!</h2>
          <Loader message={waitingMessage} />
        </div>
      </div>
    );
  }

  const isHost = session?.role === 'host';
  const me = isHost ? results.host : results.guest;
  const friend = isHost ? results.guest : results.host;

  let winnerText = "It's a draw! 🤝";
  if (results.winner !== 'draw') {
    const winnerIsMe =
      (results.winner === 'host' && isHost) || (results.winner === 'guest' && !isHost);
    winnerText = winnerIsMe ? `🏆 You won!` : `🏆 ${results.winnerName} won!`;
  }

  return (
    <div className="page-container page-container-wide result-page">
      <ErrorMessage message={error} />

      <div className="result-summary card text-center">
        <div className="result-winner-banner">{winnerText}</div>

        <div className="result-scores">
          <div className="result-score-block">
            <span className="result-score-name">{me.name} (You)</span>
            <span className="result-score-value">{me.score}</span>
            <span className="result-score-sub">/ {me.totalQuestions} correct</span>
          </div>
          <div className="result-vs">VS</div>
          <div className="result-score-block">
            <span className="result-score-name">{friend.name}</span>
            <span className="result-score-value">{friend.score}</span>
            <span className="result-score-sub">/ {friend.totalQuestions} correct</span>
          </div>
        </div>

        <div className="result-match-percentage">
          <span className="result-match-value">{results.matchPercentage}%</span>
          <span className="result-match-label">Match Percentage</span>
        </div>

        <button type="button" className="btn btn-primary btn-large" onClick={handlePlayAgain}>
          🔁 Play Again
        </button>
      </div>

      <div className="result-breakdown">
        <h2>Answer Breakdown</h2>
        {results.questions.map((q, index) => (
          <div className="card result-question-card" key={index}>
            <h3 className="result-question-text">
              {index + 1}. {q.questionText}
            </h3>
            <div className="result-options-list">
              {q.options.map((optionText, optionIndex) => {
                const isCorrect = optionIndex === q.correctOptionIndex;
                const hostPicked = optionIndex === q.hostSelectedOption;
                const guestPicked = optionIndex === q.guestSelectedOption;

                return (
                  <div
                    key={optionIndex}
                    className={`result-option-row ${isCorrect ? 'result-option-correct' : ''}`}
                  >
                    <span className="result-option-badge">{OPTION_LABELS[optionIndex]}</span>
                    <span className="result-option-text">{optionText}</span>
                    {isCorrect && <span className="badge badge-success">Correct</span>}
                    {hostPicked && (
                      <span className="badge badge-primary">{results.host.name}</span>
                    )}
                    {guestPicked && (
                      <span className="badge badge-warning">{results.guest.name}</span>
                    )}
                  </div>
                );
              })}
            </div>
            {q.bothMatched && (
              <p className="result-match-note">✨ You both picked the same answer!</p>
            )}
          </div>
        ))}
      </div>

      <div className="text-center">
        <button type="button" className="btn btn-secondary btn-large" onClick={handlePlayAgain}>
          🔁 Play Again
        </button>
      </div>
    </div>
  );
}

export default Result;
