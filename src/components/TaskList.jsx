import { useState } from 'react';
import { TaskItem } from './TaskItem';
import './TaskList.css';

export function TaskList({ tasks, onToggle, onUpdate, onDelete, onClearCompleted }) {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'created') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    if (sortBy === 'priority') {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    if (sortBy === 'dueDate') {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    return 0;
  });

  const completedCount = tasks.filter(t => t.completed).length;
  const activeCount = tasks.length - completedCount;

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <div className="task-stats">
          <span>{activeCount} active</span>
          <span>{completedCount} completed</span>
        </div>
        <div className="task-controls">
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="created">Sort by Created</option>
            <option value="priority">Sort by Priority</option>
            <option value="dueDate">Sort by Due Date</option>
          </select>
        </div>
      </div>

      <div className="task-list">
        {sortedTasks.length === 0 ? (
          <div className="empty-state">
            {filter === 'all' ? (
              <>
                <span className="empty-icon">📝</span>
                <p>No tasks yet. Add one above!</p>
              </>
            ) : filter === 'active' ? (
              <>
                <span className="empty-icon">🎉</span>
                <p>All tasks completed!</p>
              </>
            ) : (
              <>
                <span className="empty-icon">📋</span>
                <p>No completed tasks yet.</p>
              </>
            )}
          </div>
        ) : (
          sortedTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))
        )}
      </div>

      {completedCount > 0 && (
        <div className="task-list-footer">
          <button className="btn btn-clear" onClick={onClearCompleted}>
            Clear completed ({completedCount})
          </button>
        </div>
      )}
    </div>
  );
}
