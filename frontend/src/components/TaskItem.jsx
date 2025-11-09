import React from 'react';
import axios from 'axios';
import jwt from 'jsonwebtoken';
import SubTopicList from './SubTopicList';

const TaskItem = ({ topic, fetchTopics, isExpanded, onTopicClick }) => {
  const token = localStorage.getItem('token');
  const decodedToken = jwt.decode(token);
  const currentUserId = decodedToken.id;

  const handleStatusChange = async (status) => {
    try {
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      };
      await axios.put(`http://localhost:5000/api/topics/${topic._id}`, { status }, config);
      fetchTopics();
    } catch (error) {
      console.error('Error updating topic status:', error);
    }
  };

  const isOverdue = topic.status === 'Pending' && new Date(topic.deadline) < new Date();
  const isAssignedToCurrentUser = topic.assignTo._id === currentUserId;

  return (
    <div className="task-item">
      <div className="task-item-header">
        <h3>{topic.topicName}</h3>
        <p>Assigned To: {topic.assignTo.name}</p>
        <p>Assigned By: {topic.assignBy.name}</p>
        <p>End Date: {new Date(topic.deadline).toLocaleDateString()}</p>
        <p>Status: {isOverdue ? 'Overdue' : topic.status}</p>
        {isAssignedToCurrentUser && (
          <select onChange={(e) => handleStatusChange(e.target.value)} value={topic.status}>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        )}
        <button onClick={() => onTopicClick(topic._id)}>
          {isExpanded ? 'Hide Subtopics' : 'View Subtopics'}
        </button>
      </div>
      {isExpanded && <SubTopicList topicId={topic._id} />}
    </div>
  );
};

export default TaskItem;
