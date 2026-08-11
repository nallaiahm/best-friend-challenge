import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import CreateQuiz from './pages/CreateQuiz.jsx';
import JoinQuiz from './pages/JoinQuiz.jsx';
import Waiting from './pages/Waiting.jsx';
import Quiz from './pages/Quiz.jsx';
import Result from './pages/Result.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreateQuiz />} />
          <Route path="/join" element={<JoinQuiz />} />
          <Route path="/waiting/:roomCode" element={<Waiting />} />
          <Route path="/quiz/:roomCode" element={<Quiz />} />
          <Route path="/result/:roomCode" element={<Result />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
