export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  comments: number;
  files: number;
  assignees: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type TaskStatus = 'todo' | 'inProgress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskState {
  tasks: Task[];
  filter: {
    priority?: TaskPriority;
    assignee?: string;
    search?: string;
  };
}

// RootState is now defined in store/index.ts
