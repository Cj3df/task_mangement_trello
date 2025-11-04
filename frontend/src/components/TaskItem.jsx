import React from 'react';
import axios from 'axios';

const TaskItem = ({ task, fetchTasks }) => {
  const handleStatusChange = async () => {
    try {
      const newStatus = task.status === 'Pending' ? 'Completed' : 'Pending';
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/tasks/${task._id}/status`,
        { status: newStatus },
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );
      fetchTasks(); // Refresh tasks after status change
    } catch (error) {
      console.error('Error updating task status:', error);
    }
  };

  return (
    <tr>
      <td>{task.taskName}</td>
      <td>{task.assignedBy.name}</td>
      <td>{task.status}</td>
      <td>
        {task.status === 'Pending' && (
          <button onClick={handleStatusChange}>Complete</button>
        )}
      </td>
    </tr>
  );
};

export default TaskItem;
