import { RootState } from '../store';

const STORAGE_KEY = 'dashboard-task-management-state';

export const saveState = (state: RootState) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (error) {
    console.error('Error saving state to localStorage:', error);
  }
};

export const loadState = (): Partial<RootState> | undefined => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (serializedState === null) {
      return undefined;
    }
    
    const state = JSON.parse(serializedState);
    
    // Convert date strings back to Date objects
    if (state.tasks?.tasks) {
      state.tasks.tasks = state.tasks.tasks.map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt),
        updatedAt: new Date(task.updatedAt),
      }));
    }
    
    return state;
  } catch (error) {
    console.error('Error loading state from localStorage:', error);
    return undefined;
  }
};
