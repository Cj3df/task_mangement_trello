const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { /*getSubTopics,*/ createSubTopic /*, updateSubTopic, deleteSubTopic*/ } = require('../controllers/subTopicController');

// router.get('/:topicId', auth, getSubTopics);
router.post('/:topicId', auth, createSubTopic);
// router.put('/:id', auth, updateSubTopic);
// router.delete('/:id', auth, deleteSubTopic);

module.exports = router;
