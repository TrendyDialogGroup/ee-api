const axios = require('axios');

const getGistsByUsername = async (req, res) => {
  try {
    const { username } = req.params;
    const response = await axios.get(`https://api.github.com/users/${username}/gists`);
    res.json(response.data);
  } catch (error) {
    if (error.response) {
      res.status(error.response.status).json({ error: error.response.statusText });
    } else {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
};

module.exports = {
  getGistsByUsername
};
