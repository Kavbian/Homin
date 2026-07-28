const pool = require('../config/db.js')

const findUserByUsername = async (username) => {
    const query = 'SELECT * FROM homin_users WHERE username = ?'
    const [rows] = await pool.query(query, [username])
    return rows[0]
}

const findUserById = async (id) => {
    const query = 'SELECT * FROM homin_users WHERE id = ?'
    const [rows] = await pool.query(query, [id])
    return rows[0]
}

const createUser = async (username, email, hashedPassword) => {
    const query = 'INSERT INTO homin_users (username, email, password) VALUES (?, ?, ?)'
    const [result] = await pool.query(query, [username, email, hashedPassword])
    return result
}

const updateAvatar = async (userId, avatarUrl) => {
    const query = 'UPDATE homin_users SET avatar_url = ? WHERE id = ?'
    const [result] = await pool.query(query, [avatarUrl, userId])
    return result
}

const getAllUsers = async () => {
    const query = 'SELECT id, username, email, role, avatar_url, description, created_at FROM homin_users'
    const [rows] = await pool.query(query)
    return rows
}

const updateUser = async (id, { username, email, role }) => {
    const query = 'UPDATE homin_users SET username = ?, email = ?, role = ? WHERE id = ?'
    const [result] = await pool.query(query, [username, email, role, id])
    return result
}

const deleteUser = async (id) => {
    const query = 'DELETE FROM homin_users WHERE id = ?'
    const [result] = await pool.query(query, [id])
    return result
}

module.exports = { findUserByUsername, findUserById, createUser, updateAvatar, getAllUsers, updateUser, deleteUser }