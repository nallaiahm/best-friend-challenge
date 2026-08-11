import '../styles/Timer.css';

function Timer({ secondsLeft, totalSeconds = 30 }) {
  const percentage = Math.max(0, Math.min(100, (secondsLeft / totalSeconds) * 100));
  const isUrgent = secondsLeft <= 10;

  return (
    <div className={`timer-widget ${isUrgent ? 'timer-urgent' : ''}`}>
      <div className="timer-track">
        <div className="timer-fill" style={{ width: `${percentage}%` }} />
      </div>
      <span className="timer-number">{secondsLeft}s</span>
    </div>
  );
}

export default Timer;
