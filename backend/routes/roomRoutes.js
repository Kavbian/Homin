const roomControler = require('../controllers/roomController.js')
const {protect} = require('../middlewares/authMiddleware.js')
const router = require('express').Router()

router.post('/', protect, roomControler.createRoom)
router.get('/', protect, roomControler.getRooms)
router.get('/:roomId', protect, roomControler.getRoomDetail)
router.post('/:roomId/start', protect, roomControler.startGame)

module.exports = router