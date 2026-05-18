import { Router } from 'express';
import prisma from '../lib/prisma.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// GET ALL TASKS FOR USER
router.get('/', authenticate, async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' }
    });
    res.json(tasks);
  } catch (err) {
    console.error('Fetch tasks error:', err);
    res.status(500).json({ error: 'Server error fetching tasks.' });
  }
});

// CREATE A NEW TASK
router.post('/', authenticate, async (req, res) => {
  const { title, category, priority, due, notes, done, subtasks, completedAt } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'Title is required.' });
  }

  try {
    const task = await prisma.task.create({
      data: {
        userId: req.userId,
        title,
        category: category || 'Personal',
        priority: priority || 'medium',
        due,
        notes,
        done: done || false,
        subtasks: subtasks || [],
        completedAt
      }
    });
    res.status(201).json(task);
  } catch (err) {
    console.error('Create task error:', err);
    res.status(500).json({ error: 'Server error creating task.' });
  }
});

// UPDATE TASK
router.put('/:id', authenticate, async (req, res) => {
  const { id } = req.params;
  const { title, category, priority, due, notes, done, subtasks, completedAt } = req.body;

  try {
    // Verify ownership
    const existing = await prisma.task.findFirst({
      where: { id, userId: req.userId }
    });
    if (!existing) {
      return res.status(404).json({ error: 'Task not found or unauthorized.' });
    }

    const updated = await prisma.task.update({
      where: { id },
      data: {
        title,
        category,
        priority,
        due,
        notes,
        done,
        subtasks,
        completedAt
      }
    });
    res.json(updated);
  } catch (err) {
    console.error('Update task error:', err);
    res.status(500).json({ error: 'Server error updating task.' });
  }
});

// DELETE TASK
router.delete('/:id', authenticate, async (req, res) => {
  const { id } = req.params;

  try {
    // Verify ownership
    const existing = await prisma.task.findFirst({
      where: { id, userId: req.userId }
    });
    if (!existing) {
      return res.status(404).json({ error: 'Task not found or unauthorized.' });
    }

    await prisma.task.delete({ where: { id } });
    res.json({ message: 'Task deleted successfully.' });
  } catch (err) {
    console.error('Delete task error:', err);
    res.status(500).json({ error: 'Server error deleting task.' });
  }
});

// BULK SYNC OFFLINE TASKS
router.post('/sync', authenticate, async (req, res) => {
  const { tasks } = req.body;
  if (!Array.isArray(tasks)) {
    return res.status(400).json({ error: 'Tasks array is required.' });
  }

  try {
    const synced = [];
    for (const t of tasks) {
      // Avoid inserting duplicates with the exact same title if already created in database
      const existing = await prisma.task.findFirst({
        where: { userId: req.userId, title: t.title }
      });

      if (!existing) {
        const created = await prisma.task.create({
          data: {
            userId: req.userId,
            title: t.title,
            category: t.category || 'Personal',
            priority: t.priority || 'medium',
            due: t.due,
            notes: t.notes,
            done: t.done || false,
            subtasks: t.subtasks || [],
            completedAt: t.completedAt
          }
        });
        synced.push(created);
      } else {
        synced.push(existing);
      }
    }

    // Return the user's complete unified list from database
    const allTasks = await prisma.task.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' }
    });

    res.json(allTasks);
  } catch (err) {
    console.error('Bulk sync error:', err);
    res.status(500).json({ error: 'Server error syncing tasks.' });
  }
});

export default router;
