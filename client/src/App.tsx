import { useState, useEffect } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { TaskItem } from './components/TaskItem';
import { AddTask } from './components/AddTask';
import { tasksApi } from './api/tasks';
import type { Task, CreateTaskDto } from '../../shared/schemas';
import './App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await tasksApi.getAll();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddTask = async (taskData: CreateTaskDto) => {
    const newTask = await tasksApi.create(taskData);
    setTasks([...tasks, newTask]);
  };

  const handleUpdateTask = async (id: number, completed: boolean) => {
    try {
      const updatedTask = await tasksApi.update(id, { completed });
      setTasks(tasks.map((t) => (t.id === id ? updatedTask : t)));
    } catch (err) {
      console.error('Failed to update task:', err);
      alert('Failed to update task');
    }
  };

  const handleDeleteTask = async (id: number) => {
    try {
      await tasksApi.delete(id);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      console.error('Failed to delete task:', err);
      alert('Failed to delete task');
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = tasks.findIndex((t) => t.id === active.id);
    const newIndex = tasks.findIndex((t) => t.id === over.id);

    const reorderedTasks = arrayMove(tasks, oldIndex, newIndex);
    
    // Update local state optimistically
    setTasks(reorderedTasks);

    // Update order values and sync with backend
    const tasksWithNewOrder = reorderedTasks.map((task, index) => ({
      id: task.id,
      order: index,
    }));

    try {
      await tasksApi.reorder({ tasks: tasksWithNewOrder });
    } catch (err) {
      console.error('Failed to reorder tasks:', err);
      // Reload tasks if reorder fails
      loadTasks();
    }
  };

  if (isLoading) {
    return (
      <div className="app">
        <div className="container">
          <h1>Task Tracker</h1>
          <div className="loading">Loading tasks...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="container">
          <h1>Task Tracker</h1>
          <div className="error">
            {error}
            <button onClick={loadTasks} className="retry-button">
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>Task Tracker</h1>
          <p className="subtitle">Organize and prioritize your tasks</p>
        </header>

        <AddTask onAdd={handleAddTask} />

        {tasks.length === 0 ? (
          <div className="empty-state">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="12" y="12" width="40" height="40" rx="4" />
              <path d="M12 24h40M24 12v12M40 12v12" />
            </svg>
            <p>No tasks yet. Add your first task to get started!</p>
          </div>
        ) : (
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
              <div className="task-list">
                {tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onUpdate={handleUpdateTask}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>
        )}
      </div>
    </div>
  );
}

export default App;
