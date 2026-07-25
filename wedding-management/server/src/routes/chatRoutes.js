const express = require('express');
const chatController = require('../controllers/chatController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();
router.use(authMiddleware);

router.get('/:conversationId', chatController.getMessages);
router.post('/send', chatController.sendMessage);

module.exports = router;
