import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Ticket } from '../types';

export default function ProjectBoardPage() {
    const { projectId } = useParams<{ projectId: string }>();
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // New ticket state
    const [newTicketTitle, setNewTicketTitle] = useState('');
    const [newTicketDesc, setNewTicketDesc] = useState('');
    const [isCreating, setIsCreating] = useState(false);

    useEffect(() => {
        if (projectId) {
            fetchTickets();
        }
    }, [projectId]);

    const fetchTickets = async () => {
        try {
            const response = await fetch(`http://localhost:4000/api/projects/${projectId}/tickets`);
            if (!response.ok) throw new Error('Failed to fetch tickets');
            const data = await response.json();
            setTickets(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateTicket = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTicketTitle.trim() || !projectId) return;
        setIsCreating(true);

        try {
            const response = await fetch(`http://localhost:4000/api/projects/${projectId}/tickets`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: newTicketTitle, description: newTicketDesc })
            });
            if (!response.ok) throw new Error('Failed to create ticket');

            setNewTicketTitle('');
            setNewTicketDesc('');
            fetchTickets();
        } catch (err) {
            alert('Error creating ticket');
        } finally {
            setIsCreating(false);
        }
    };

    const handleMoveTicket = async (ticketId: number, currentStatus: Ticket['status'], direction: 'next' | 'prev') => {
        const statusOrder: Ticket['status'][] = ['todo', 'in_progress', 'done'];
        const currentIndex = statusOrder.indexOf(currentStatus);
        const nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;

        if (nextIndex < 0 || nextIndex >= statusOrder.length) return;
        const newStatus = statusOrder[nextIndex];

        try {
            const response = await fetch(`http://localhost:4000/api/tickets/${ticketId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            if (!response.ok) throw new Error('Failed to update ticket');
            fetchTickets();
        } catch (err) {
            alert('Failed to move ticket');
        }
    };

    const renderColumn = (status: Ticket['status'], title: string) => {
        const columnTickets = tickets.filter(t => t.status === status);
        return (
            <div className="board-column">
                <h2>{title} ({columnTickets.length})</h2>
                <div className="tickets-container">
                    {columnTickets.map(ticket => (
                        <div key={ticket.id} className="ticket-card">
                            <h3>{ticket.title}</h3>
                            {ticket.description && <p>{ticket.description}</p>}
                            <div className="ticket-actions">
                                {status !== 'todo' && (
                                    <button onClick={() => handleMoveTicket(ticket.id, status, 'prev')}>←</button>
                                )}
                                {status !== 'done' && (
                                    <button onClick={() => handleMoveTicket(ticket.id, status, 'next')}>→</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    if (isLoading) return <div>Loading board...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="board-page">
            <div className="board-header">
                <Link to="/" className="back-link">← Back to Projects</Link>
                <h1>Project Board {projectId}</h1>
            </div>

            <div className="create-ticket-section">
                <h3>Add Ticket</h3>
                <form onSubmit={handleCreateTicket} className="create-ticket-form">
                    <input
                        value={newTicketTitle}
                        onChange={e => setNewTicketTitle(e.target.value)}
                        placeholder="Ticket Title"
                        required
                    />
                    <input
                        value={newTicketDesc}
                        onChange={e => setNewTicketDesc(e.target.value)}
                        placeholder="Description (optional)"
                    />
                    <button type="submit" disabled={isCreating}>Add</button>
                </form>
            </div>

            <div className="board-columns">
                {renderColumn('todo', 'To Do')}
                {renderColumn('in_progress', 'In Progress')}
                {renderColumn('done', 'Done')}
            </div>
        </div>
    );
}
