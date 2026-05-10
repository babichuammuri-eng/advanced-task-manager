import { useAppDispatch, useAppSelector } from '../hooks/reduxHooks';
import { setFilter } from '../features/tasks/tasksSlice';
import type { FilterStatus } from '../features/tasks/tasksSlice';

const filters: FilterStatus[] = ['all', 'active', 'completed'];

const FilterBar = () => {
  const dispatch = useAppDispatch();
  const currentFilter = useAppSelector((state) => state.tasks.filter);

  return (
    <div className="flex gap-2 mb-6">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition ${
            currentFilter === f
              ? 'bg-blue-500 text-white shadow'
              : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default FilterBar;