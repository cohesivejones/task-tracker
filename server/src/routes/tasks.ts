import { Router, Request, Response } from 'express';
import { db } from '../db';
import { tasks } from '../db/schema';
import { eq, desc } from 'drizzle-orm';
import { createTaskSchema, updateTaskSchema, reorderTasksSchema } from '../../../shared/schemas';

const router = Router();

// Get all tasks
router.get('/', async (req: Request, res: Response) => {
  try {
    const allTasks = await db.select().from(tasks).orderBy(tasks.order);
    res.json(allTasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// Create a new task
router.post('/', async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validatedData = createTaskSchema.parse(req.body);
    
    // Get the highest order value to append new task at the end
    const lastTask = await db.select().from(tasks).orderBy(desc(tasks.order)).limit(1);
    const newOrder = lastTask.length > 0 ? lastTask[0].order + 1 : 0;

    const [newTask] = await db.insert(tasks).values({
      title: validatedData.title,
      description: validatedData.description,
      order: newOrder,
      completed: false,
    }).returning();

    res.status(201).json(newTask);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// Update a task
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    
    // Validate request body
    const validatedData = updateTaskSchema.parse(req.body);

    const [updatedTask] = await db.update(tasks)
      .set(validatedData)
      .where(eq(tasks.id, id))
      .returning();

    if (!updatedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(updatedTask);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// Update task orders (for drag and drop)
router.put('/reorder/batch', async (req: Request, res: Response) => {
  try {
    // Validate request body
    const validatedData = reorderTasksSchema.parse(req.body);
    
    // Update each task's order
    for (const task of validatedData.tasks) {
      await db.update(tasks)
        .set({ order: task.order })
        .where(eq(tasks.id, task.id));
    }

    const allTasks = await db.select().from(tasks).orderBy(tasks.order);
    res.json(allTasks);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: 'Failed to reorder tasks' });
  }
});

// Delete a task
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id as string);
    
    const [deletedTask] = await db.delete(tasks)
      .where(eq(tasks.id, id))
      .returning();

    if (!deletedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

export default router;
