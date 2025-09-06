/**
 * Optimized TaskList component with loading, error, and empty states
 * Uses React.memo to prevent unnecessary re-renders
 * Displays tasks with retry functionality on errors
 */

import React, { memo } from 'react';

const TaskItem = memo(({ task }) => (
  <div style={{ padding: '8px', border: '1px solid #ddd', margin: '4px 0' }}>
    <h4>{task.title}</h4>
    <p>Status: {task.status} | Priority: {task.priority}</p>
  </div>
));

const TaskList = memo(({ tasks, loading, error, onRetry }) => {
  if (loading) {
    return <div>Loading tasks...</div>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <button onClick={onRetry}>Retry</button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return <div>No tasks found. Try a different search.</div>;
  }

  return (
    <div>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
});

export default TaskList;