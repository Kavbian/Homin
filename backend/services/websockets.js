const socketIo = require('socket.io');
const jwt = require('jsonwebtoken')
const topicModel = require('../models/topicModel.js')
const roomModel = require('../models/roomModel.js')
const questionModel = require('../models/questionModel.js');
const messageModel = require('../models/messageModel.js');
const userModel = require('../models/userModel.js')
const { generateQuestionsForTopics } = require('./aiService.js');

const roomVotes = {}

const verifySocketToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_SECRET)
    } catch (error) {
        return null
    }
}

const initializeWebSockets = (server) => {
    const io = socketIo(server, {
        cors: { origin: process.env.FRONTEND_URL || '*' }
    });

    const leaveRoom = (socket, roomId = null) => {
        if (socket.roomId && socket.roomId !== roomId) {
            socket.leave(socket.roomId)

            io.to(socket.roomId).emit('user_left', {
                userId: socket.user.userId,
                username: socket.user.username
            })

            socket.roomId = null
        }
    }

    io.use((socket, next) => {
        const token = socket.handshake.auth.token;
        const user = verifySocketToken(token);

        if (!user) {
            return next(new Error('authentication error'))
        }

        socket.user = user;
        next();
    })

    io.on('connection', (socket) => {
        console.log('A user connected:', socket.id);

        socket.on('join_room', async (data) => {
            leaveRoom(socket, data.roomId)

            socket.roomId = data.roomId;
            socket.join(socket.roomId);

            const socketsInRoom = await io.in(socket.roomId).fetchSockets()
            const currentParticipants = socketsInRoom.map(async (s) => {
                const user = await userModel.findUserById(s.user.userId)

                if(!user) {
                    return {
                        userId: s.user.userId,
                        username: s.user.username,
                        avatarUrl: null
                    }
                }

                return {
                    userId: user.id,
                    username: user.username,
                    avatarUrl: user.avatar_url
                }
            })

            Promise.all(currentParticipants).then(results => {
                io.to(socket.roomId).emit('participants_list', { participants: results })
            })
        })


        socket.on('submit_topic', async (data) => {
            const { topic } = data

            const newTopic = await topicModel.createTopic(socket.roomId, socket.user.userId, topic)
            io.to(socket.roomId).emit('topic_added', {
                id: newTopic.insertId,
                userId: socket.user.userId,
                topic: topic
            })
        })

        socket.on('send_message', async (data) => {
            const { questionId, content, avatarUrl } = data;

            await messageModel.createMessage(questionId, socket.user.userId, content)

            io.to(socket.roomId).emit('new_message', {
                userId: socket.user.userId,
                username: socket.user.username,
                avatarUrl: avatarUrl,
                content: content,
                questionId: questionId
            })

        })

        socket.on('vote_resolve', async (data) => {
            const { questionId } = data

            if (!roomVotes[socket.roomId]) roomVotes[socket.roomId] = new Set();
            roomVotes[socket.roomId].add(socket.user.userId)

            const roomSize = io.sockets.adapter.rooms.get(socket.roomId)?.size || 1;
            if (roomVotes[socket.roomId].size >= roomSize || socket.user.role === 'admin') {
                await questionModel.updateQuestionStatus(questionId, 'resolved')

                const allQuestions = await questionModel.getQuestionsByRoom(socket.roomId)
                const activeQuestions = allQuestions.filter(q => q.status === 'active')
                if (activeQuestions.length > 0) {
                    const randomIndex = Math.floor(Math.random() * activeQuestions.length)
                    const randomQuestion = activeQuestions[randomIndex]

                    roomVotes[socket.roomId].clear()

                    io.to(socket.roomId).emit('next_question', {
                        currentQuestion: randomQuestion
                    })
                } else {
                    await roomModel.updateRoomStatus(socket.roomId, 'finished')
                    io.to(socket.roomId).emit('game_over')
                }
            }
        })

        socket.on('leave_room', () => {
            leaveRoom(socket)
        })

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);

            leaveRoom(socket);
        });
    });

    return io;
};

module.exports = { initializeWebSockets };
