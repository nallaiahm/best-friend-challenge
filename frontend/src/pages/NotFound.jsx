import { Link } from 'react-router-dom';
import '../styles/NotFound.css';

function NotFound() {
  return (
    <div className="page-container not-found-page text-center">
      <div className="not-found-emoji">🧭</div>
      <h1 className="not-found-code">404</h1>
      <h2>Page Not Found</h2>
      <p>The page you're looking for doesn't exist or the link may be broken.</p>
      <Link to="/" className="btn btn-primary btn-large">
        ⬅ Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
