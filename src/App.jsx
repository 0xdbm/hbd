import { useTasks } from './hooks/useTasks';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import './App.css';

function App() {
  const { tasks, addTask, updateTask, deleteTask, toggleComplete, clearCompleted } = useTasks();

  const handleAddTask = ({ title, description, priority, dueDate }) => {
    addTask(title, description, priority, dueDate);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="app-subtitle">Stay organized, get things done</p>
      </header>
      <main className="app-main">
        <TaskForm onSubmit={handleAddTask} />
        <TaskList
          tasks={tasks}
          onToggle={toggleComplete}
          onUpdate={updateTask}
          onDelete={deleteTask}
          onClearCompleted={clearCompleted}
        />
      </main>
      <footer className="app-footer">
        <p>Built with React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
