import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { getQuiz, extractErrorMessage } from '../services/api.js';
import { getSession } from '../services/session.js';
import '../styles/Waiting.css';

const POLL_INTERVAL_MS = 2500;

function Waiting() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const session = getSession();

  const [quizInfo, setQuizInfo] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const pollRef = useRef(null);

  useEffect(() => {
    if (!session || session.roomCode !== roomCode) {
      navigate('/');
      return undefined;
    }

    let isMounted = true;

    const poll = async () => {
      try {
        const data = await getQuiz(roomCode);
        if (!isMounted) return;
        setQuizInfo(data);
        setError('');

        if (data.status === 'active' || data.status === 'completed') {
          navigate(`/quiz/${roomCode}`);
        }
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomCode]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setError('Could not copy automatically. Please copy the code manually.');
    }
  };

  const shareUrl = `${window.location.origin}/join?room=${roomCode}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Best Friend Challenge',
          text: `Join my Best Friend Challenge quiz! Room code: ${roomCode}`,
          url: shareUrl,
        });
      } catch (err) {
        // user cancelled share sheet - no action needed
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="page-container waiting-page text-center">
      <ErrorMessage message={error} />

      <div className="card waiting-card">
        <div className="waiting-emoji">⏳</div>
        <h1>Waiting for your friend...</h1>
        <p>Share this room code with your best friend so they can join.</p>

        <div className="room-code-display">{roomCode}</div>

        <div className="waiting-actions">
          <button type="button" className="btn btn-secondary" onClick={handleCopy}>
            {copied ? '✅ Copied!' : '📋 Copy Code'}
          </button>
          <button type="button" className="btn btn-primary" onClick={handleShare}>
            📤 Share Invite
          </button>
        </div>

        {quizInfo && (
          <p className="waiting-meta">
            {quizInfo.totalQuestions} question{quizInfo.totalQuestions === 1 ? '' : 's'} ready
            &middot; hosted by {quizInfo.hostName}
          </p>
        )}

        <Loader message="Waiting for your friend to join the room..." />
      </div>
    </div>
  );
}

export default Waiting;
