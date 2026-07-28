const pool = require('../config/db.js')

const createRoom = async(name, createdByUserId) => {
    const query = 'INSERT INTO homin_rooms (name, created_by) VALUES (?, ?)'
    const [result] = await pool.query(query, [name, createdByUserId])
    return result;
}

const getAllActiveRooms = async() => {
    const query = 'SELECT * FROM homin_rooms WHERE status = "active" OR status = "lobby"'
    const [rows] = await pool.query(query)
    return rows
}

const updateRoomStatus = async (roomId, status) => {
    const query = 'UPDATE homin_rooms SET status = ? WHERE id = ?'
    const [result] = await pool.query(query, [status, roomId])
    return result
}

const getRoomById = async (roomId) => {
    const query = 'SELECT * FROM homin_rooms WHERE id = ?'
    const [rows] = await pool.query(query, [roomId])
    return rows[0]
}

module.exports = { createRoom, getAllActiveRooms, updateRoomStatus, getRoomById}