import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { fetchTasks } from '../features/tasks/tasksSlice';
import TaskItem from './TaskItem';
import SkeletonLoader from './SkeletonLoader';

const TaskList = () => {
  const dispatch = useAppDispatch();
  const { tasks, filter, loading, error } = useAppSelector((state) => state.tasks);

  // Fetch tasks on first load
  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  // Filter tasks based on selected filter
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  // Loading state - show skeleton
  if (loading) return <SkeletonLoader />;

  // Error state
  if (error) return (
    <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-center">
      ⚠️ {error}
    </div>
  );

  // Empty state
  if (filteredTasks.length === 0) return (
    <div className="p-8 text-center text-gray-400">
      No tasks found.
    </div>
  );

  return (
    <div className="space-y-3">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;