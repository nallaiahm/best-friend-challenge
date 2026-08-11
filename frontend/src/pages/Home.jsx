import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page-container home-page">
      <div className="home-hero text-center">
        <div className="home-emoji">🤝</div>
        <h1>
          The <span className="gradient-text">Best Friend Challenge</span>
        </h1>
        <p className="home-subtitle">
          Create a quiz about yourself, challenge your best friend to guess your answers,
          and find out your true match percentage!
        </p>
      </div>

      <div className="home-actions">
        <button
          type="button"
          className="btn btn-primary btn-large btn-block"
          onClick={() => navigate('/create')}
        >
          🚀 Create a Quiz
        </button>
        <button
          type="button"
          className="btn btn-secondary btn-large btn-block"
          onClick={() => navigate('/join')}
        >
          🔑 Join with a Room Code
        </button>
      </div>

      <div className="home-steps card">
        <h3>How it works</h3>
        <ol className="home-steps-list">
          <li>Create custom questions about yourself with 4 answer options each.</li>
          <li>Share your unique room code with your best friend.</li>
          <li>Your friend joins and answers every question, racing a 30 second timer.</li>
          <li>Once you both finish, see your score, match percentage and the winner!</li>
        </ol>
      </div>
    </div>
  );
}

export default Home;
