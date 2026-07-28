import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { createRoom } from "../services/apiService"
import HeaderAndError from "../components/HeaderAndError"

export default function CreateRoom() {
    const [roomName, setRoomName] = useState('')
    const [error, setError] = useState('')

    const navigate = useNavigate()

    useEffect(() => {
        document.title = 'Create Room - Homin'
    }, [])

    const handleCreateRoom = async (e) => {
        e.preventDefault()
        setError('')
        if(!roomName.trim()) {
            setError('Room name cannot be empty.')
            return
        }
        try {
            const data = await createRoom(roomName)
            navigate(`/room/${data.insertId}`)
        }
        catch (error) {
            setError(error.message)
        }
    }

    return (
        <div className='flex flex-col'>
            <HeaderAndError text='Create Room' error={error} />
            <form onSubmit={handleCreateRoom} className="flex flex-col gap-4">
                <input
                    type="text"
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    placeholder="Room name"
                    aria-label="Room name"
                    className="bg-stone-100 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-amber-500 flex-grow text-stone-850"
                />
                <button
                    type='submit'
                    className="bg-amber-900 px-6 py-3 text-white rounded-xl text-sm font-bold hover:bg-orange-500 transition cursor-pointer shrink-0"
                >
                    Create Room
                </button>
            </form>
        </div>
    )
}