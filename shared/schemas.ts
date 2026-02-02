import { z } from 'zod';

export const taskSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  completed: z.boolean(),
  order: z.number(),
  createdAt: z.string(),
});

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  completed: z.boolean().optional(),
  order: z.number().optional(),
});

export const reorderTasksSchema = z.object({
  tasks: z.array(z.object({
    id: z.number(),
    order: z.number(),
  })),
});

export type Task = z.infer<typeof taskSchema>;
export type CreateTaskDto = z.infer<typeof createTaskSchema>;
export type UpdateTaskDto = z.infer<typeof updateTaskSchema>;
export type ReorderTasksDto = z.infer<typeof reorderTasksSchema>;
