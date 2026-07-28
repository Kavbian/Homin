const userModel = require('../models/userModel')
const bcrypt = require('bcrypt')

const uploadAvatar = async (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({message: 'No file uploaded'})
        }

        const avatarUrl = `/uploads/${req.file.filename}`

        await userModel.updateAvatar(req.user.userId, avatarUrl)

        res.json({
            message: 'Avatar uploaded',
            avatarUrl: avatarUrl
        })
    } catch (error) {
        next(error)
    }
}

const getAllUsers = async (req, res, next) => {
    try {
        const users = await userModel.getAllUsers()
        res.json({ users })
    } catch (error) {
        next(error)
    }
}

const createUser = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        
        const existingUser = await userModel.findUserByUsername(username);
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await userModel.createUser(username, email, hashedPassword);
        
        if (req.body.role && req.body.role === 'admin') {
            const newUser = await userModel.findUserByUsername(username);
            if (newUser) {
                await userModel.updateUser(newUser.id, { username, email, role: 'admin' });
            }
        }

        res.status(201).json({ message: "User created successfully" });
    } catch (error) {
        next(error)
    }
}

const updateUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { username, email, role } = req.body;
        
        const user = await userModel.findUserById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        await userModel.updateUser(id, { username, email, role });
        res.json({ message: "User updated successfully" })
    } catch (error) {
        next(error)
    }
}

const deleteUser = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await userModel.findUserById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        await userModel.deleteUser(id);
        res.json({ message: "User deleted successfully" })
    } catch (error) {
        next(error)
    }
}

module.exports = { uploadAvatar, getAllUsers, createUser, updateUser, deleteUser }