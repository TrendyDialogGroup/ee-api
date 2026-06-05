const express = require('express');
const router = express.Router();
const { getGistsByUsername } = require('../controllers/gists.controller');

router.get('/:username', getGistsByUsername);

module.exports = router;
