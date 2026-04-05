import React from 'react';
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const tasks = useSelector((state) => state.tasks.tasks);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div style={styles.sidebar}>
      <h2>Dashboard</h2>

      <div style={styles.card}>
        <p>Total Tasks</p>
        <h3>{total}</h3>
      </div>

      <div style={{ ...styles.card, background: '#4CAF50' }}>
        <p>Completed</p>
        <h3>{completed}</h3>
      </div>

      <div style={{ ...styles.card, background: '#f44336' }}>
        <p>Pending</p>
        <h3>{pending}</h3>
      </div>
    </div>
  );
};

const styles = {
  sidebar: {
    width: '250px',
    height: '100vh',
    background: '#1e1e2f',
    color: 'white',
    padding: '20px',
  },
  card: {
    background: '#3a3a5a',
    padding: '15px',
    marginTop: '15px',
    borderRadius: '10px',
    textAlign: 'center',
  },
};

export default Sidebar;