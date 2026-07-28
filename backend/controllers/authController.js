const bcrypt = require('bcrypt')
const userModel = require('../models/userModel.js')
const AppError = require('../utils/AppError.js')
const jwt = require('jsonwebtoken')

const register = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        const user = await userModel.findUserByUsername(username);
        if(user) {
            return next(new AppError("User already exists", 400))
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await userModel.createUser(username, email, hashedPassword);
        res.status(201).json({ message: "User registered successfully" });
    }
    catch (e) {
        next(e);
    }
}

const login = async (req, res, next) => {
    try {
        const {username, password} = req.body;
        const user = await userModel.findUserByUsername(username);

        if (!user) {
            return next(new AppError("Invalid credentials", 401))
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch) {
            return next(new AppError('Wrong password', 401))
        }

        const token = jwt.sign(
            {
                userId: user.id,
                username: user.username,
                role: user.role
            }, 
            process.env.JWT_SECRET, 
            {
                expiresIn: '24h'
            }
        );

        res.status(200).json({
            token, 
            username, 
            avatarUrl: user.avatar_url,
            email: user.email,
            description: user.description,
            role: user.role
        })
    }
    catch (e) {
        next(e);
    }
}

module.exports = { register, login }