import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRooms } from '../services/apiService.js';
import { Users, LoaderCircle } from 'lucide-react';
import HeaderAndError from '../components/HeaderAndError.jsx'

export default function Dashboard() {
    const colors = [
        'bg-amber-100',
        'bg-orange-100',
        'bg-pink-100',
        'bg-lime-100',
        'bg-cyan-100',
        'bg-indigo-100',
        'bg-purple-100',
        'bg-yellow-100'
    ]

    const [rooms, setRooms] = useState([])
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const data = await getRooms()
                setRooms(data.rooms)
            }
            catch (e) {
                setError(e.message)
            }
        }

        fetchRooms()
        document.title = 'Dashboard - Homin'
    }, [])

    return (
        <div className='flex flex-col h-full'>
            <HeaderAndError text='Lobby' error={error} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {rooms.map((r) => {
                    return (
                        <div
                            key={r.id}
                            className='bg-white rounded-3xl p-6 shadow-sm border border-stone-100 flex flex-col justify-between gap-2'
                        >

                            {/* paticipants count and room status */}
                            <div className='flex justify-between items-center'>
                                <div className="flex gap-2">
                                    {r.status === 'active' && (
                                        <div className="flex gap-2 items-center justify-center bg-green-200 rounded-full px-5 py-1 border border-green-400">
                                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                            <span className='text-sm'>Active</span>
                                        </div>
                                    )}
                                    {r.status === 'lobby' && (
                                        <div className="flex gap-2 items-center bg-yellow-200 rounded-full px-5 py-1 border border-yellow-400">
                                            <LoaderCircle className="animate-spin w-3 h-3 text-yellow-500" />
                                            <span className='text-sm'>Lobby</span>
                                        </div>
                                    )}
                                </div>
                                <div className="text-sm bg-stone-200 rounded-full px-5 py-1 flex items-center gap-1 border border-stone-400">
                                    <Users className='w-4 h-4 fill-current'/>
                                    <span>{r.participantCount}</span>
                                </div>
                            </div>

                            {/* room name */}
                            <span className='text-3xl font-bold'>{r.name}</span>

                            {/* topics */}
                            <div className="flex flex-wrap gap-2">
                                {r.topics && r.topics.map(topic => {
                                    const color = colors[topic.id % colors.length]
                                    return (
                                        <div
                                            key={topic.id}
                                            className={`${color} text-sm rounded-full px-5 py-1`}
                                        >
                                            {topic.topic}
                                        </div>
                                    )
                                })}
                            </div>

                            <div className='flex justify-end items-center mt-auto'>
                                <button
                                    onClick={() => { navigate(`/room/${r.id}`) }}
                                    aria-label={`Join room ${r.name}`}
                                    className='bg-amber-900 text-white font-bold py-2 px-6 rounded-xl hover:bg-amber-800 transition cursor-pointer'
                                >
                                    Join Room
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}