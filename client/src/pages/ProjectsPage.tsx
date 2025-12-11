import { useState, useEffect } from 'react';
import { Project } from '../types';
import { Link } from 'react-router-dom';

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [newProjectName, setNewProjectName] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProjects = async () => {
        try {
            const response = await fetch('http://localhost:4000/api/projects');
            if (!response.ok) throw new Error('Failed to fetch projects');
            const data = await response.json();
            setProjects(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleCreateProject = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newProjectName.trim()) return;

        try {
            const response = await fetch('http://localhost:4000/api/projects', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: newProjectName }),
            });

            if (!response.ok) throw new Error('Failed to create project');

            setNewProjectName('');
            fetchProjects(); // Refresh list
        } catch (err) {
            alert(err instanceof Error ? err.message : 'Failed to create project');
        }
    };

    if (isLoading) return <div>Loading projects...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="container">
            <h1>Projects</h1>

            <form onSubmit={handleCreateProject} className="create-project-form">
                <input
                    type="text"
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    placeholder="New Project Name"
                    className="input-field"
                />
                <button type="submit" disabled={!newProjectName.trim()}>Create Project</button>
            </form>

            <ul className="project-list">
                {projects.map((project) => (
                    <li key={project.id} className="project-item">
                        <Link to={`/projects/${project.id}`}>{project.name}</Link>
                        <span className="date">{new Date(project.createdAt).toLocaleDateString()}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
