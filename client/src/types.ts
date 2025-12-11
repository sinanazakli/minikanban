export interface Project {
    id: number;
    name: string;
    createdAt: string; // JSON dates are strings
}

export interface Ticket {
    id: number;
    projectId: number;
    title: string;
    description: string | null;
    status: 'todo' | 'in_progress' | 'done';
    createdAt: string;
    updatedAt: string;
}
