export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  order: number;
  createdAt: string;
}

export interface CreateTaskDto {
  title: string;
  description: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  completed?: boolean;
  order?: number;
}
