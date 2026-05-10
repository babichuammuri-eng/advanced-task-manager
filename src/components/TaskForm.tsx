import { useState } from 'react';
import { useAppDispatch } from '../hooks/reduxHooks';
import { addTask } from '../features/tasks/tasksSlice';

const TaskForm = () => {
  const dispatch = useAppDispatch();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    // Validation: not empty and at least 3 characters
    if (!title.trim() || title.trim().length < 3) {
      setError('Task title must be at least 3 characters.');
      return;
    }
    dispatch(addTask(title.trim()));
    setTitle('');
    setError('');
  };

  return (
    <div className="mb-6">
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="Add a new task..."
          className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleSubmit}
          className="px-5 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition font-medium"
        >
          Add
        </button>
      </div>
      {/* Validation error message */}
      {error && <p className="mt-2 text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default TaskForm;