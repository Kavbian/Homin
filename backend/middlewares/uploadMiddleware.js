const multer = require('multer');
const path = require('path');

// Configure exactly where and how files are saved
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Save them in the backend/uploads folder
    },
    filename: (req, file, cb) => {
        // Create a unique filename: "avatar-userId-timestamp.png"
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + req.user.userId + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

// Create the upload middleware
const upload = multer({ storage: storage });

module.exports = upload;