const messageModel = require('../models/messageModel.js')

const getMessagesByQuestion = async (req, res) => {
    const messages = await messageModel.getMessagesByQuestion(req.params.questionId)
    return res.status(200).json({messages})
}

module.exports = { getMessagesByQuestion }