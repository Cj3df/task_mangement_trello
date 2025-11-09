import React, { useState, useEffect } from 'react';
import TaskList from './TaskList';
import CreateTopicModal from './CreateTopicModal';
import axios from 'axios';

const Dashboard = () => {
  const [topics, setTopics] = useState([]);
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [view, setView] = useState('assignedToMe');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });

  const fetchTopics = async () => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        params: {
          view,
          status: statusFilter,
          from: dateRange.from,
          to: dateRange.to,
        },
      };
      const res = await axios.get('http://localhost:5000/api/topics', config);
      setTopics(res.data);
    } catch (error) {
      console.error('Error fetching topics:', error);
    }
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        };
        const res = await axios.get('http://localhost:5000/api/users', config);
        setUsers(res.data);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
    fetchTopics();
    fetchUsers();
  }, [view, statusFilter, dateRange]);

  const handleCreateTopic = async (topic) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      };
      await axios.post('http://localhost:5000/api/topics', topic, config);
      fetchTopics();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error creating topic:', error);
    }
  };

  const filteredTopics = topics.filter((topic) =>
    topic.topicName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Task Management</h1>
        <button onClick={() => setIsModalOpen(true)}>Create Topic</button>
      </div>
      <div className="dashboard-views">
        <button onClick={() => setView('assignedToMe')}>Assigned To Me</button>
        <button onClick={() => setView('assignedByMe')}>Assigned By Me</button>
      </div>
      <div className="dashboard-filters">
        <input
          type="text"
          placeholder="Search by topic name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
        <input
          type="date"
          value={dateRange.from}
          onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
        />
        <input
          type="date"
          value={dateRange.to}
          onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
        />
      </div>
      {isModalOpen && (
        <CreateTopicModal
          users={users}
          onCreateTask={handleCreateTopic}
          onClose={() => setIsModalOpen(false)}
        />
      )}
      <TaskList topics={filteredTopics} fetchTopics={fetchTopics} />
    </div>
  );
};

export default Dashboard;
