const router = require('express').Router()
const userController = require('../controllers/userController')
const upload = require('../middlewares/uploadMiddleware.js')
const { protect, adminOnly } = require('../middlewares/authMiddleware.js')

router.post('/upload-avatar', protect, upload.single('avatar'), userController.uploadAvatar)

router.get('/', protect, adminOnly, userController.getAllUsers)
router.post('/', protect, adminOnly, userController.createUser)
router.put('/:id', protect, adminOnly, userController.updateUser)
router.delete('/:id', protect, adminOnly, userController.deleteUser)

module.exports = router