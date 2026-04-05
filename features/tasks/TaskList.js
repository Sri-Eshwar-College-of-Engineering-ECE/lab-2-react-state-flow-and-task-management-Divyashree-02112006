import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTask, deleteTask } from './taskSlice';

const TaskList = () => {
  const tasks = useSelector((state) => state.tasks.tasks);
  const dispatch = useDispatch();
  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  return (
    <div>
      <h2>Tasks</h2>

      {/* Filters */}
      <div style={styles.filterContainer}>
        <button onClick={() => setFilter('all')} style={styles.filterBtn}>All</button>
        <button onClick={() => setFilter('completed')} style={styles.filterBtn}>Completed</button>
        <button onClick={() => setFilter('pending')} style={styles.filterBtn}>Pending</button>
      </div>

      {filteredTasks.length === 0 && <p>No tasks available</p>}

      {filteredTasks.map((task) => (
        <div key={task.id} style={styles.taskCard}>
          <span style={{
            textDecoration: task.completed ? 'line-through' : 'none'
          }}>
            {task.title}
          </span>

          <div>
            <button
              onClick={() => dispatch(toggleTask(task.id))}
              style={styles.doneBtn}
            >
              {task.completed ? 'Undo' : 'Done'}
            </button>

            <button
              onClick={() => dispatch(deleteTask(task.id))}
              style={styles.deleteBtn}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  filterContainer: {
    marginBottom: '15px',
  },
  filterBtn: {
    marginRight: '10px',
    padding: '6px 12px',
    borderRadius: '5px',
    border: 'none',
    background: '#6200ea',
    color: 'white',
    cursor: 'pointer',
  },
  taskCard: {
    background: '#f1f3f6',
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '8px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  doneBtn: {
    marginRight: '10px',
    background: '#2196F3',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '5px',
  },
  deleteBtn: {
    background: '#e91e63',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '5px',
  },
};

export default TaskList;