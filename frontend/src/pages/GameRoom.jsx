import { useParams, useOutletContext } from 'react-router-dom'
import { useSocket } from '../contexts/SocketContext.jsx'
import { getRoomDetail, startGame, getMessagesByQuestion } from '../services/apiService.js'
import { useState, useEffect } from 'react'
import GameRoomLobby from '../components/GameRoomLobby.jsx'
import GameRoomChat from '../components/GameRoomChat.jsx'

export default function GameRoom() {
    const { roomId } = useParams()
    const socket = useSocket()
    const { setActiveRoom } = useOutletContext() || {}
    const [room, setRoom] = useState(null)

    useEffect(() => {
        if (room && setActiveRoom) {
            setActiveRoom({ id: room.id, name: room.name })
        }
    }, [room, setActiveRoom])

    const [topics, setTopics] = useState([])
    const [participants, setParticipants] = useState([])
    const [messages, setMessages] = useState([])
    const [error, setError] = useState('')
    const [isGameStarted, setIsGameStarted] = useState(false)
    const [currentQuestion, setCurrentQuestion] = useState(null)
    const [showChat, setShowChat] = useState(false)
    const [questions, setQuestions] = useState([])

    useEffect(() => {
        const fetchRoomData = async () => {
            try {
                const data = await getRoomDetail(roomId)
                setRoom(data)
                setTopics(data.topics || [])

                const isActive = data.status === 'active'
                if(isActive) {
                    setIsGameStarted(true);
                    setShowChat(true);
                    setQuestions(data.questions)

                    const activeQ = data.questions.find(q => q.status === 'active');
                    setCurrentQuestion(activeQ)

                    if(activeQ) {
                        const history = await getMessagesByQuestion(activeQ.id)
                        setMessages(history.messages);
                    }
                }
            }
            catch (e) {
                setError(e.message)
            }
        }

        fetchRoomData()
    }, [roomId])

    useEffect(() => {
        if (!socket || !roomId) return

        document.title = `Game Room ${roomId} - Homin`

        socket.emit('join_room', { roomId })

        socket.on('participants_list', (data) => {
            setParticipants(data.participants)
        })

        socket.on('user_left', (user) => {
            setParticipants((prev) => {
                return prev.filter(p => p.userId !== user.userId)
            })
        })

        socket.on('topic_added', (topic) => {
            setTopics((prev) => [...prev, topic])
        })

        socket.on('new_message', (msg) => {
            setMessages((prev) => [...prev, msg])
        })

        socket.on('game_started', (data) => {
            setCurrentQuestion(data.currentQuestion)
            setIsGameStarted(true)
            setShowChat(true)
        })

        socket.on('next_question', (data) => {
            setCurrentQuestion(data.currentQuestion);
            setMessages([])
        })
        
        socket.on('game_over', () => {
            setIsGameStarted(false)
            setShowChat(false)
            setError('The game has finished!')
        })

        return () => {
            socket.off('participants_list')
            socket.off('user_left')
            socket.off('topic_added')
            socket.off('new_message')
            socket.off('game_started')
            socket.emit('leave_room')
        }
    }, [socket, roomId])

    const onSubmitTopic = async (topicText) => {
        if (!socket || !topicText.trim()) return;

        socket.emit('submit_topic', { topic: topicText })
    }

    const onStartGame = async () => {
        if(isGameStarted) {
            setShowChat(true);
            return;
        }

        try {
            setError('');

            await startGame(roomId)
        }
        catch (e) {
            setError(e.message)
        }
    }

    const onSubmitMessage = (messageText) => {
        if (!socket || !messageText.trim()) return;

        const myAvatarUrl = localStorage.getItem('avatarUrl') || null;

        socket.emit('send_message', { questionId: currentQuestion.id, content: messageText, avatarUrl: myAvatarUrl });
    }

    const onVoteResolve = () => {
        if (!socket || !currentQuestion) return;
        socket.emit('vote_resolve', { questionId: currentQuestion.id })
    }

    if (!room) return <div className="p-8 text-red">Loading...</div>


    return showChat ? (
        <GameRoomChat
            room={room}
            participants={participants}
            messages={messages}
            currentQuestion={currentQuestion}
            onSubmitMessage={onSubmitMessage}
            onVoteResolve={onVoteResolve}
            onBack={() => setShowChat(false)}
            error={error}
        />
    ) : (
        <GameRoomLobby
            room={room}
            participants={participants}
            topics={topics}
            onStartGame={onStartGame}
            onSubmitTopic={onSubmitTopic}
            isGameStarted={isGameStarted}
            questions={questions}
            error={error}
        />
    );
}