const pool = require('../config/db.js')

const createQuestion = async(topicId, content) => {
    const query = 'INSERT INTO homin_questions (topic_id, content) VALUES (?, ?)'
    const [result] = await pool.query(query, [topicId, content])
    return result
}

const getQuestionsByTopic = async(topicId) => {
    const query = 'SELECT * FROM homin_questions WHERE topic_id = ? ORDER BY created_at ASC'
    const [rows] = await pool.query(query, [topicId])
    return rows
}

const saveGeneratedQuestions = async (questions) => {
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
        return null;
    }
    const query = 'INSERT INTO homin_questions (topic_id, content) VALUES ?'
    const queryArgs = questions.map(q => [q.topicId, q.question])

    const [result] = await pool.query(query, [queryArgs])
    return result
}

const updateQuestionStatus = async (questionId, status) => {
    const query = 'UPDATE homin_questions SET status = ? WHERE id = ?'
    const [result] = await pool.query(query, [status, questionId])
    return result
}

 const getQuestionsByRoom = async (roomId) => {
    const query = `
        SELECT q.*
        FROM homin_questions q
        JOIN homin_topics t
        ON q.topic_id = t.id
        WHERE t.room_id = ?
    `
    const [rows] = await pool.query(query, [roomId])
    return rows
 }

module.exports = { createQuestion, getQuestionsByTopic, saveGeneratedQuestions, updateQuestionStatus, getQuestionsByRoom}