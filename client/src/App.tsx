import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProjectsPage from './pages/ProjectsPage';
import ProjectBoardPage from './pages/ProjectBoardPage';
import './App.css';

function App() {
    return (
        <Router>
            <div className="app-layout">
                <Routes>
                    <Route path="/" element={<ProjectsPage />} />
                    <Route path="/projects/:projectId" element={<ProjectBoardPage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
