import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-blue-600 mb-1">Task Manager</h1>
          <p className="text-gray-500">Stay organized. Get things done.</p>
        </div>
        <div className="bg-gray-50 rounded-2xl shadow-md p-6">
          <TaskForm />
          <FilterBar />
          <TaskList />
        </div>
      </div>
    </div>
  );
};

export default App;