import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import Timer from '../components/Timer.jsx';
import { getQuiz, submitAnswer, extractErrorMessage } from '../services/api.js';
import { getSession } from '../services/session.js';
import '../styles/Quiz.css';

const QUESTION_SECONDS = 30;
const OPTION_LABELS = ['A', 'B', 'C', 'D'];

function Quiz() {
  const { roomCode } = useParams();
  const navigate = useNavigate();
  const session = getSession();

  const [quiz, setQuiz] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timerRef = useRef(null);
  const questionStartRef = useRef(Date.now());

  // Redirect guard: must have a valid session for this room.
  useEffect(() => {
    if (!session || session.roomCode !== roomCode) {
      navigate('/');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomCode]);

  // Load quiz questions once.
  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const data = await getQuiz(roomCode);
        if (!isMounted) return;
        setQuiz(data);
      } catch (err) {
        if (isMounted) setError(extractErrorMessage(err));
      } finally {
        if (isMounted) setIsLoading(false);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, [roomCode]);

  const goToNextQuestion = useCallback(() => {
    setQuiz((prevQuiz) => {
      if (!prevQuiz) return prevQuiz;

      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;
        if (nextIndex >= prevQuiz.totalQuestions) {
          navigate(`/result/${roomCode}`);
          return prevIndex;
        }
        return nextIndex;
      });

      return prevQuiz;
    });

    setSelectedOption(null);
    setIsLocked(false);
    setSecondsLeft(QUESTION_SECONDS);
    questionStartRef.current = Date.now();
  }, [navigate, roomCode]);

  const handleSubmitAnswer = useCallback(
    async (optionIndex) => {
      if (isLocked || !session) return;

      setIsLocked(true);
      setSelectedOption(optionIndex);
      setIsSubmitting(true);

      const timeTaken = Math.round((Date.now() - questionStartRef.current) / 1000);

      try {
        await submitAnswer({
          roomCode,
          playerId: session.playerId,
          questionIndex: currentIndex,
          selectedOption: optionIndex,
          timeTaken,
        });
      } catch (err) {
        setError(extractErrorMessage(err));
      } finally {
        setIsSubmitting(false);
      }

      window.setTimeout(() => {
        goToNextQuestion();
      }, 900);
    },
    [isLocked, session, roomCode, currentIndex, goToNextQuestion]
  );

  useEffect(() => {
    if (!quiz || isLocked) return undefined;

    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleSubmitAnswer(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [currentIndex, quiz, isLocked]);

  if (isLoading) {
    return (
      <div className="page-container">
        <Loader message="Loading your quiz..." />
      </div>
    );
  }

  if (error && !quiz) {
    return (
      <div className="page-container">
        <ErrorMessage message={error} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return (
      <div className="page-container">
        <ErrorMessage message="This quiz has no questions." />
      </div>
    );
  }

  const question = quiz.questions[currentIndex];
  const progress = ((currentIndex + 1) / quiz.totalQuestions) * 100;

  return (
    <div className="page-container quiz-page">
      <ErrorMessage message={error} />

      <div className="quiz-progress-header">
        <div className="quiz-progress-track">
          <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="quiz-progress-label">
          Question {currentIndex + 1} of {quiz.totalQuestions}
        </span>
      </div>

      <Timer secondsLeft={secondsLeft} totalSeconds={QUESTION_SECONDS} />

      <div className="card quiz-question-card">
        <h2 className="quiz-question-text">{question.questionText}</h2>

        <div className="quiz-options">
          {question.options.map((optionText, optionIndex) => {
            const isSelected = selectedOption === optionIndex;
            return (
              <button
                key={optionIndex}
                type="button"
                className={`quiz-option ${isSelected ? 'quiz-option-selected' : ''} ${
                  isLocked && !isSelected ? 'quiz-option-disabled' : ''
                }`}
                onClick={() => handleSubmitAnswer(optionIndex)}
                disabled={isLocked || isSubmitting}
              >
                <span className="quiz-option-badge">{OPTION_LABELS[optionIndex]}</span>
                <span className="quiz-option-text">{optionText}</span>
              </button>
            );
          })}
        </div>

        {isLocked && (
          <p className="quiz-locked-message">
            🔒 Answer locked in! Moving to the next question...
          </p>
        )}
      </div>
    </div>
  );
}

export default Quiz;
