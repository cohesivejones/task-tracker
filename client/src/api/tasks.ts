import type { Task, CreateTaskDto, UpdateTaskDto, ReorderTasksDto } from '../../../shared/schemas';

// Use relative URL so it works in both dev and production
const API_URL = '/api/tasks';

export const tasksApi = {
  async getAll(): Promise<Task[]> {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Failed to fetch tasks');
    return response.json();
  },

  async create(data: CreateTaskDto): Promise<Task> {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create task');
    return response.json();
  },

  async update(id: number, data: UpdateTaskDto): Promise<Task> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update task');
    return response.json();
  },

  async reorder(data: ReorderTasksDto): Promise<Task[]> {
    const response = await fetch(`${API_URL}/reorder/batch`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to reorder tasks');
    return response.json();
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete task');
  },
};
