const pool = require('../config/db.js')

const createTopic = async (roomId, userId, topic) => {
    const query = 'INSERT INTO homin_topics (room_id, user_id, topic) VALUES (?, ?, ?)'
    const [result] = await pool.query(query, [roomId, userId, topic])
    return result
}

const getTopicsByRoom = async (roomId) => {
    const query = 'SELECT * FROM homin_topics WHERE room_id = ?'
    const [rows] = await pool.query(query, [roomId])
    return rows
}

module.exports = {createTopic, getTopicsByRoom}