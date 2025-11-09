import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jwt from 'jsonwebtoken';

const SubTopicList = ({ topicId }) => {
  const [subTopics, setSubTopics] = useState([]);
  const [subTopicName, setSubTopicName] = useState('');
  const [deadline, setDeadline] = useState('');

  const fetchSubTopics = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      };
      const res = await axios.get(`http://localhost:5000/api/subtopics/${topicId}`, config);
      setSubTopics(res.data);
    } catch (error) {
      console.error('Error fetching sub-topics:', error);
    }
  };

  useEffect(() => {
    fetchSubTopics();
  }, []);

  const handleCreateSubTopic = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      };
      await axios.post(`http://localhost:5000/api/subtopics/${topicId}`, { subTopicName, deadline }, config);
      fetchSubTopics();
      setSubTopicName('');
      setDeadline('');
    } catch (error) {
      console.error('Error creating sub-topic:', error);
    }
  };

  const handleStatusChange = async (subTopicId, status) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      };
      await axios.put(`http://localhost:5000/api/subtopics/${subTopicId}`, { status }, config);
      fetchSubTopics();
    } catch (error) {
      console.error('Error updating sub-topic status:', error);
    }
  };

  const handleDeleteSubTopic = async (subTopicId) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      };
      await axios.delete(`http://localhost:5000/api/subtopics/${subTopicId}`, config);
      fetchSubTopics();
    } catch (error) {
      console.error('Error deleting sub-topic:', error);
    }
  };

  const token = localStorage.getItem('token');
  const decodedToken = jwt.decode(token);
  const currentUserId = decodedToken.id;

  return (
    <div className="sub-topic-list">
      <h4>Sub-Topics</h4>
      <form onSubmit={handleCreateSubTopic}>
        <input
          type="text"
          placeholder="Sub-topic name"
          value={subTopicName}
          onChange={(e) => setSubTopicName(e.target.value)}
        />
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />
        <button type="submit">Add Sub-Topic</button>
      </form>
      {subTopics.map((subTopic) => {
        const isOverdue = subTopic.status === 'Pending' && new Date(subTopic.deadline) < new Date();
        return (
          <div key={subTopic._id} className="sub-topic-item">
            <p>{subTopic.subTopicName}</p>
            <p>Deadline: {new Date(subTopic.deadline).toLocaleDateString()}</p>
            <p>Status: {isOverdue ? 'Overdue' : subTopic.status}</p>
            <select onChange={(e) => handleStatusChange(subTopic._id, e.target.value)} value={subTopic.status}>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
            <button onClick={() => handleDeleteSubTopic(subTopic._id)}>Delete</button>
          </div>
        );
      })}
    </div>
  );
};

export default SubTopicList;
