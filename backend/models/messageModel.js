const pool = require('../config/db.js')

const createMessage = async (questionId, userId, content) => {
    const query = 'INSERT INTO homin_messages (question_id, user_id, content) VALUES (?, ?, ?)'
    const [result] = await pool.query(query, [questionId, userId, content])
    return result
}

const getMessagesByQuestion = async (questionId) => {
    const query = `
        SELECT hm.*, u.username, u.avatar_url AS avatarUrl
        FROM homin_messages hm
        JOIN homin_users u ON hm.user_id = u.id
        WHERE hm.question_id = ? 
        ORDER BY hm.created_at ASC
    `
    const [rows] = await pool.query(query, [questionId])
    return rows
}

module.exports = { createMessage, getMessagesByQuestion }