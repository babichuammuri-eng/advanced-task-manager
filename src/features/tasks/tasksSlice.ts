import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

// Task type definition
export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

// Filter type
export type FilterStatus = 'all' | 'active' | 'completed';

// State shape
interface TasksState {
  tasks: Task[];
  filter: FilterStatus;
  loading: boolean;
  error: string | null;
}

const initialState: TasksState = {
  tasks: [],
  filter: 'all',
  loading: false,
  error: null,
};

// Async thunk to fetch tasks from API
export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=15');
  if (!response.ok) throw new Error('Failed to fetch tasks');
  const data: Task[] = await response.json();
  return data;
});

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Add a new task
    addTask: (state, action: PayloadAction<string>) => {
      const newTask: Task = {
        id: Date.now(),
        title: action.payload,
        completed: false,
      };
      state.tasks.push(newTask);
    },
    // Toggle completion status
    toggleTask: (state, action: PayloadAction<number>) => {
      const task = state.tasks.find((t) => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    // Edit a task title
    editTask: (state, action: PayloadAction<{ id: number; title: string }>) => {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (task && !task.completed) task.title = action.payload.title;
    },
    // Delete a task
    deleteTask: (state, action: PayloadAction<number>) => {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload);
    },
    // Set filter
    setFilter: (state, action: PayloadAction<FilterStatus>) => {
      state.filter = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Something went wrong';
      });
  },
});

export const { addTask, toggleTask, editTask, deleteTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;