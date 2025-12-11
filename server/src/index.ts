import express from 'express';
import cors from 'cors';

import projectRoutes from './routes/projectRoutes';
import ticketRoutes from './routes/ticketRoutes';

const app = express();
const PORT = 4000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api/projects', projectRoutes);
app.use('/api/tickets', ticketRoutes);

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
