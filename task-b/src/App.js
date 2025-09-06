/**
 * Main React application with debounced search and performance optimizations
 * Features: debounced search input, loading/error states, memoized callbacks
 * Demonstrates React performance best practices with useMemo, useCallback, and memo
 */

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useDebounce } from './hooks/useDebounce';
import TaskList from './components/TaskList';

// Mock data
const mockTasks = [
  { id: 1, title: 'Complete project setup', status: 'done', priority: 'high' },
  { id: 2, title: 'Write API documentation', status: 'doing', priority: 'medium' },
  { id: 3, title: 'Fix login bug', status: 'todo', priority: 'high' },
  { id: 4, title: 'Update dependencies', status: 'todo', priority: 'low' },
  { id: 5, title: 'Code review', status: 'doing', priority: 'medium' },
  { id: 6, title: 'Deploy to staging', status: 'done', priority: 'high' },
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Simulate API call
  const fetchTasks = useCallback(async (search) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Simulate occasional error
      if (Math.random() < 0.1) {
        throw new Error('Failed to fetch tasks');
      }
      
      return mockTasks.filter(task => 
        task.title.toLowerCase().includes(search.toLowerCase())
      );
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks(debouncedSearchTerm).then(setTasks);
  }, [debouncedSearchTerm, fetchTasks]);

  const handleSearchChange = useCallback((e) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleRetry = useCallback(() => {
    fetchTasks(debouncedSearchTerm).then(setTasks);
  }, [debouncedSearchTerm, fetchTasks]);

  const filteredTasks = useMemo(() => tasks, [tasks]);

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Task List</h1>
      
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={handleSearchChange}
        style={{
          width: '100%',
          padding: '8px',
          marginBottom: '20px',
          fontSize: '16px'
        }}
      />
      
      <TaskList 
        tasks={filteredTasks}
        loading={loading}
        error={error}
        onRetry={handleRetry}
      />
    </div>
  );
}

export default App;