const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');

// Load env vars
dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const db = 'mongodb://localhost:27017/task-management';

mongoose
  .connect(db)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log(err));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/topics', require('./routes/topics'));
app.use('/api/subtopics', require('./routes/subtopics'));
app.use('/api/users', require('./routes/users'));

const port = 5000;

app.listen(port, () => console.log(`Server started on port ${port}`));
