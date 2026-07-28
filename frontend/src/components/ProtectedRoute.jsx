import { Navigate } from 'react-router-dom'
import { isTokenValid } from '../../utils/authUtils'

export default function ProtectedRoute({ children }) {
    const token = localStorage.getItem('token')

    if (!isTokenValid(token)) {
        return <Navigate to='/login' replace />
    }

    return children
}