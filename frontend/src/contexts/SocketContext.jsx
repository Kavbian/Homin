import { createContext, useContext, useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { isTokenValid } from '../../utils/authUtils';

const SocketContext = createContext();

export const useSocket = () => {
    return useContext(SocketContext)
}

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null)

    useEffect(() => {
        const token = localStorage.getItem('token')

        if(isTokenValid(token)) {
            const newSocket = io(import.meta.env.VITE_WS_URL, {
                auth: { token }
            })

            setSocket(newSocket)

            return () => newSocket.disconnect()
        }
    }, [])

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    )
}