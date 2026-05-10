import { useState } from 'react';
import { useAppDispatch } from '../hooks/reduxHooks';
import { toggleTask, editTask, deleteTask } from '../features/tasks/tasksSlice';
import type { Task } from '../features/tasks/tasksSlice';

interface Props {
  task: Task;
}

const TaskItem = ({ task }: Props) => {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);
  const [error, setError] = useState('');

  const handleEdit = () => {
    // Validation
    if (!editValue.trim() || editValue.trim().length < 3) {
      setError('Title must be at least 3 characters.');
      return;
    }
    dispatch(editTask({ id: task.id, title: editValue.trim() }));
    setIsEditing(false);
    setError('');
  };

  return (
    <div className={`flex flex-col p-4 bg-white rounded-xl shadow-sm border-l-4 transition-all ${
      task.completed ? 'border-green-400 opacity-70' : 'border-blue-400'
    }`}>
      <div className="flex items-center gap-3">
        {/* Completion toggle */}
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => dispatch(toggleTask(task.id))}
          className="w-5 h-5 accent-blue-500 cursor-pointer shrink-0"
        />

        {/* Title or edit input */}
        {isEditing ? (
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleEdit()}
            className="flex-1 px-3 py-1 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            autoFocus
          />
        ) : (
          <span className={`flex-1 text-gray-800 ${task.completed ? 'line-through text-gray-400' : ''}`}>
            {task.title}
          </span>
        )}

        {/* Action buttons - only show if not completed */}
        {!task.completed && (
          <div className="flex gap-2 shrink-0">
            {isEditing ? (
              <>
                <button
                  onClick={handleEdit}
                  className="px-3 py-1 text-sm bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                >
                  Save
                </button>
                <button
                  onClick={() => { setIsEditing(false); setEditValue(task.title); setError(''); }}
                  className="px-3 py-1 text-sm bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-3 py-1 text-sm bg-yellow-400 text-white rounded-lg hover:bg-yellow-500 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => dispatch(deleteTask(task.id))}
                  className="px-3 py-1 text-sm bg-red-400 text-white rounded-lg hover:bg-red-500 transition"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Edit validation error */}
      {error && <p className="mt-2 text-sm text-red-500 pl-8">{error}</p>}
    </div>
  );
};

export default TaskItem;