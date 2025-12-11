import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';

const router = Router();


// GET /api/projects
router.get('/', async (req: Request, res: Response) => {
    try {
        const projects = await prisma.project.findMany({
            orderBy: { createdAt: 'desc' },
        });
        res.json(projects);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch projects' });
    }
});

// POST /api/projects
router.post('/', async (req: Request, res: Response) => {
    try {
        const { name } = req.body;
        if (!name || typeof name !== 'string' || name.trim() === '') {
            res.status(400).json({ error: 'Project name is required' });
            return; // Ensure we return to stop execution
        }

        const project = await prisma.project.create({
            data: { name: name.trim() },
        });
        res.status(201).json(project);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create project' });
    }
});

// GET /api/projects/:projectId/tickets
router.get('/:projectId/tickets', async (req: Request, res: Response) => {
    try {
        const { projectId } = req.params;
        const pId = parseInt(projectId);
        if (isNaN(pId)) {
            res.status(400).json({ error: 'Invalid project ID' });
            return;
        }

        const tickets = await prisma.ticket.findMany({
            where: { projectId: pId },
            orderBy: { createdAt: 'asc' },
        });
        res.json(tickets);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch tickets' });
    }
});

// POST /api/projects/:projectId/tickets
router.post('/:projectId/tickets', async (req: Request, res: Response) => {
    try {
        const { projectId } = req.params;
        const { title, description } = req.body;
        const pId = parseInt(projectId);

        if (isNaN(pId)) {
            res.status(400).json({ error: 'Invalid project ID' });
            return;
        }
        if (!title || typeof title !== 'string' || title.trim() === '') {
            res.status(400).json({ error: 'Ticket title is required' });
            return;
        }

        const ticket = await prisma.ticket.create({
            data: {
                projectId: pId,
                title: title.trim(),
                description: description || '',
                status: 'todo', // Default status
            },
        });
        res.status(201).json(ticket);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create ticket' });
    }
});

export default router;
