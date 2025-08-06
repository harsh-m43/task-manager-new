import { useState } from 'react';
import { useTasks } from '../context/TaskContext';

export default function TaskList({ onEdit, editingTaskId }) {
  const { 
    tasks, 
    filter, 
    currentPage, 
    itemsPerPage, 
    deleteTask, 
    setFilter, 
    setPage, 
    setItemsPerPage 
  } = useTasks();

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return task.priority === filter;
  });

  const totalPages = Math.ceil(filteredTasks.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTasks = filteredTasks.slice(startIndex, startIndex + itemsPerPage);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(id);
    }
  };

  const [itemsPerPageOption, setItemsPerPageOption] = useState(itemsPerPage);

  return (
    <div className="task-list">
      <div className="filters">
        <label>Filter by:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Tasks</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>
        <label style={{ marginLeft: 16 }}>Items per page:</label>
        <select value={itemsPerPageOption} onChange={e => { setItemsPerPageOption(Number(e.target.value)); setItemsPerPage(Number(e.target.value)); setPage(1); }}>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>

      <div className="task-count">
        Showing {paginatedTasks.length} of {filteredTasks.length} tasks
      </div>

      {paginatedTasks.length === 0 ? (
        <div className="no-tasks">No tasks found. Try changing your filter or add a new task.</div>
      ) : (
        <div className="tasks">
          {paginatedTasks.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''} ${editingTaskId === task.id ? 'editing' : ''}`}>
              <div className="task-content">
                <h4>{task.title}</h4>
                <div className="task-meta">
                  <span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span>
                  <span className={`status ${task.completed ? 'completed' : 'pending'}`}>{task.completed ? 'Completed' : 'Pending'}</span>
                  {task.dueDate && <span className="due-date">Due: {task.dueDate}</span>}
                </div>
              </div>
              <div className="task-actions">
                <button onClick={() => onEdit(task)}>Edit</button>
                <button onClick={() => handleDelete(task.id)} className="delete">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage(currentPage - 1)} disabled={currentPage === 1}>Previous</button>
          <span>Page {currentPage} of {totalPages}</span>
          <button onClick={() => setPage(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
        </div>
      )}
    </div>
  );
}
