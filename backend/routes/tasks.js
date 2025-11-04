const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getTasks, createTask, updateTaskStatus } = require('../controllers/taskController');

router.get('/', auth, getTasks);

router.post('/', auth, createTask);

router.put('/:taskId/status', auth, updateTaskStatus);

module.exports = router;
