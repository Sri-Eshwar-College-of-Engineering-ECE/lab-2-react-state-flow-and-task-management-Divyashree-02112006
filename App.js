import React from 'react';
import AddTask from './components/AddTask';
import TaskList from './features/tasks/TaskList';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <div style={styles.container}>
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div style={styles.main}>
        <div style={styles.card}>
          <h1 style={{ textAlign: 'center' }}>Task Manager</h1>
          <AddTask />
          <TaskList />
        </div>
      </div>

    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    background: '#f4f6f9',
    height: '100vh',
  },
  main: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '500px',
    background: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
  },
};

export default App;