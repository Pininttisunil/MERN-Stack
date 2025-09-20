const express = require('express');
const router = express.Router();
const { createPost, getFeed } = require('../controllers/postController');
const auth = require('../middleware/authMiddleware');

router.post('/', auth, createPost);
router.get('/feed', auth, getFeed);

module.exports = router;

