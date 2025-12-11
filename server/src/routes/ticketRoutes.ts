import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';

const router = Router();

// GET /api/projects/:projectId/tickets
// Note: This route is technically relative to /api/projects if mounted there, 
// but the requirement says /api/projects/:projectId/tickets.
// Often it's easier to mount a project-sub-router or handle it in specific files.
// I will handle specific ticket operations here. 
// However, the prompt 4.4 asks for :
// GET /api/projects/:projectId/tickets
// POST /api/projects/:projectId/tickets
// PATCH /api/tickets/:ticketId
// I will split them or handle them all in one router but be careful with mounting path.
// To keep it simple, I'll export a router for tickets and a router for project-tickets?
// No, I'll put the /api/projects/:projectId/tickets routes in projectRoutes.ts or here?
// The prompt implies a structure. I'll put project-related ticket routes in projectRoutes.ts for now,
// or better, I will mount this router at /api and define full paths, or mount at /api/projects and /api/tickets.

// Let's stick to the separation in AGENTS.md. 
// "Implement Ticket Routes" implies a separate file, but the paths overlap with projects.
// I'll put the creation/listing in projectRoutes.ts to keep logical grouping for /projects/:id/..., 
// and the update in ticketRoutes.ts for /tickets/:id.

// wait, I will modify projectRoutes to include the nested ticket routes to be safe/simple,
// AND create ticketRoutes for the direct access.

// actually, let's look at projectRoutes.ts I just wrote. It handles / (projects).
// I will add the nested routes there.

// This file (ticketRoutes.ts) will handle /api/tickets/*
// PATCH /api/tickets/:ticketId

router.patch('/:ticketId', async (req: Request, res: Response) => {
    try {
        const { ticketId } = req.params;
        const { status, title, description } = req.body;

        const id = parseInt(ticketId);
        if (isNaN(id)) {
            res.status(400).json({ error: 'Invalid ticket ID' });
            return;
        }

        // Validation for status if provided
        if (status && !['todo', 'in_progress', 'done'].includes(status)) {
            res.status(400).json({ error: 'Invalid status value' });
            return;
        }

        const updatedTicket = await prisma.ticket.update({
            where: { id },
            data: {
                ...(title && { title }),
                ...(description !== undefined && { description }), // allow clearing description? or just update
                ...(status && { status }),
            },
        });

        res.json(updatedTicket);
    } catch (error) {
        // Check for record not found
        // @ts-ignore
        if (error.code === 'P2025') {
            res.status(404).json({ error: 'Ticket not found' });
            return;
        }
        console.error(error);
        res.status(500).json({ error: 'Failed to update ticket' });
    }
});

export default router;
