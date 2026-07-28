const roomModel = require('../models/roomModel.js')
const topicModel = require('../models/topicModel.js')
const questionModel = require('../models/questionModel.js')
const { generateQuestionsForTopics } = require('../services/aiService.js')


const startGame = async (req, res, next) => {
    try {
        const roomId = req.params.roomId

        const topics = await topicModel.getTopicsByRoom(roomId)
        if (!topics || topics.length === 0) {
            return res.status(400).json({
                message: 'Cannot start game without topics!'
            })
        }

        await roomModel.updateRoomStatus(roomId, 'active')

        const generatedQuestions = await generateQuestionsForTopics(topics);
        if (generatedQuestions && generatedQuestions.length > 0) {
            await questionModel.saveGeneratedQuestions(generatedQuestions);
        } else {
            return res.status(502).json({
                message: "AI service failed to generate the questions"
            })
        }

        const allQuestions = await questionModel.getQuestionsByRoom(roomId)
        const activeQuestions = allQuestions.filter(q => q.status === 'active')

        req.io.to(roomId).emit('game_started', {
            message: 'The AI has finished generation the questions. Let\'s begin!',
            currentQuestion: activeQuestions[0]
        })

        res.status(200).json({ message: 'Game has started!' })
    }
    catch (e) {
        next(e)
    }
}

const createRoom = async (req, res, next) => {
    try {
        const name = req.body.name
        const userId = req.user.userId

        const room = await roomModel.createRoom(name, userId)
        res.status(201).json(room)
    }
    catch (e) {
        next(e)
    }
}

const getRooms = async (req, res, next) => {
    try {
        const rooms = await roomModel.getAllActiveRooms()

        const roomsDetailed = await Promise.all(rooms.map(async(room) => {
            const liveSockets = req.io.sockets.adapter.rooms.get(String(room.id))
            const connectionsCount = liveSockets ? liveSockets.size : 0

            const topics = await topicModel.getTopicsByRoom(room.id)

            return {
                ...room,
                participantCount: connectionsCount,
                topics: topics
            }
        }))

        res.status(200).json({ rooms: roomsDetailed })
    }
    catch (e) {
        next(e)
    }
}

const getRoomDetail = async (req, res, next) => {
    try {
        const roomId = req.params.roomId

        const room = await roomModel.getRoomById(roomId)
        if (!room) return res.status(404).json({ message: 'room not found' })

        const topics = await topicModel.getTopicsByRoom(roomId)

        const questions = await questionModel.getQuestionsByRoom(roomId)

        res.status(200).json({
            id: room.id,
            name: room.name,
            status: room.status,
            topics: topics,
            questions: questions
        })
    }
    catch (e) {
        next(e)
    }
}



module.exports = { createRoom, getRooms, getRoomDetail, startGame }