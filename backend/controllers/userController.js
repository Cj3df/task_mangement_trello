const User = require('../models/User');

const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('_id name');
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
};

module.exports = {
  getUsers,
};
