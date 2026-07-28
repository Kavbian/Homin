const messageController = require('../controllers/messageController.js')
const router = require('express').Router()
const {protect} = require('../middlewares/authMiddleware.js')

router.get('/:questionId', protect, messageController.getMessagesByQuestion)

module.exports = router