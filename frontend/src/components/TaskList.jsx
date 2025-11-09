import React, { useState } from 'react';
import TaskItem from './TaskItem';

const TaskList = ({ topics, fetchTopics }) => {
  const [expandedTopic, setExpandedTopic] = useState(null);

  const handleTopicClick = (topicId) => {
    if (expandedTopic === topicId) {
      setExpandedTopic(null);
    } else {
      setExpandedTopic(topicId);
    }
  };

  return (
    <div className="task-list">
      {topics.map((topic) => (
        <TaskItem
          key={topic._id}
          topic={topic}
          fetchTopics={fetchTopics}
          isExpanded={expandedTopic === topic._id}
          onTopicClick={handleTopicClick}
        />
      ))}
    </div>
  );
};

export default TaskList;
