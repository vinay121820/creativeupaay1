import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Task, TaskStatus, TaskPriority, TaskState } from '../types';

const initialState: TaskState = {
  tasks: [
    {
      id: '1',
      title: 'Brainstorming',
      description: 'Brainstorming brings team members\' diverse experience into play.',
      status: 'todo',
      priority: 'low',
      comments: 12,
      files: 0,
      assignees: ['user1', 'user2', 'user3'],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      title: 'Design System',
      description: 'It just needs to adapt the UI from what you did before',
      status: 'inProgress',
      priority: 'high',
      comments: 12,
      files: 15,
      assignees: ['user1', 'user2', 'user3'],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      title: 'Wireframes',
      description: 'Low fidelity wireframes include the most basic content and visuals.',
      status: 'todo',
      priority: 'high',
      comments: 2,
      files: 0,
      assignees: ['user4', 'user5'],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '4',
      title: 'Research',
      description: 'User research helps you to create an optimal product for users.',
      status: 'done',
      priority: 'high',
      comments: 10,
      files: 3,
      assignees: ['user1', 'user6'],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ],
  filter: {},
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>) => {
      const newTask: Task = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      state.tasks.push(newTask);
    },
    updateTaskStatus: (state, action: PayloadAction<{ id: string; status: TaskStatus }>) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) {
        task.status = action.payload.status;
        task.updatedAt = new Date();
      }
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = { ...action.payload, updatedAt: new Date() };
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
    setFilter: (state, action: PayloadAction<{ priority?: TaskPriority; assignee?: string; search?: string }>) => {
      state.filter = action.payload;
    },
    clearFilter: (state) => {
      state.filter = {};
    },
  },
});

export const {
  addTask,
  updateTaskStatus,
  updateTask,
  deleteTask,
  setFilter,
  clearFilter,
} = taskSlice.actions;

export default taskSlice.reducer;
