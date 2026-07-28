const jwt = require('jsonwebtoken')
const AppError = require('../utils/AppError.js')

const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer')) {
            return next(new AppError('Unauthorized', 401))
        }
            
        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded

        next()
    } 
    catch(e) {
        next(e)
    }
}

const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next()
    } else {
        return next(new AppError('Forbidden: Admins only', 403))
    }
}

module.exports = { protect, adminOnly }