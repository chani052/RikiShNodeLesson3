import express from 'express';
import { getAll, getById, create, update, remove } from '../service/service.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.send('Hello, World!');
});

export default router;

router.get('/tremps', async (req, res) => {
    try {
        const tremps = await getAll();
        res.json(tremps);
    } catch (error) {
        console.error('Error fetching tremps:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }   
});

router.get('/tremps/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const tremp = await getById(id);
        if (!tremp) {
            return res.status(404).json({ error: 'Tremp not found' });
        }
        res.json(tremp);
    } catch (error) {
        console.error('Error fetching tremp:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.post('/tremps', async (req, res) => {
    const trempData = req.body;
    try {
        const newTremp = await create(trempData);
        res.status(201).json(newTremp);
    } catch (error) {
        console.error('Error creating tremp:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.put('/tremps/:id', async (req, res) => {
    const { id } = req.params;
    const updateData = req.body;
    try {
        const updatedTremp = await update(id, updateData);
        if (!updatedTremp) {
            return res.status(404).json({ error: 'Tremp not found' });
        }
        res.json(updatedTremp);
    } catch (error) {
        console.error('Error updating tremp:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

router.delete('/tremps/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const deletedTremp = await remove(id);
        if (!deletedTremp) {
            return res.status(404).json({ error: 'Tremp not found' });
        }
        res.json({ message: 'Tremp deleted successfully' });
    } catch (error) {
        console.error('Error deleting tremp:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


