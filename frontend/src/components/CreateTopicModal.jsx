import React, { useState } from 'react';

const CreateTopicModal = ({ users, onCreateTask, onClose }) => {
  const [topicName, setTopicName] = useState('');
  const [assignTo, setAssignTo] = useState('');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateTask({ topicName, assignTo, deadline });
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Create Topic</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Topic Name"
            value={topicName}
            onChange={(e) => setTopicName(e.target.value)}
            required
          />
          <select value={assignTo} onChange={(e) => setAssignTo(e.target.value)} required>
            <option value="" disabled>
              Assign to
            </option>
            {users.map(user => (
              <option key={user._id} value={user._id}>
                {user.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            required
          />
          <button type="submit">Create Topic</button>
          <button type="button" onClick={onClose}>Close</button>
        </form>
      </div>
    </div>
  );
};

export default CreateTopicModal;
