import { login } from '../services/apiService.js'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Flame, Lock, ArrowRight } from 'lucide-react'
import { getAvatarUrl } from '../../utils/getAvatarUrl.js'

import { useAuth } from '../contexts/AuthContext'

export default function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const { setAvatarUrl, setEmail, setDescription, setRole } = useAuth()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        try {
            const data = await login(username, password)
            localStorage.setItem('token', data.token)
            localStorage.setItem('username', data.username)

            if(data.avatarUrl) {
                const url = getAvatarUrl(data.avatarUrl)
                localStorage.setItem('avatarUrl', url)
                setAvatarUrl(url)
            } else {
                localStorage.removeItem('avatarUrl')
                setAvatarUrl(null)
            }

            if(data.email) {
                localStorage.setItem('email', data.email)
                setEmail(data.email)
            } else {
                localStorage.removeItem('email')
                setEmail(null)
            }

            if(data.description) {
                localStorage.setItem('description', data.description)
                setDescription(data.description)
            } else {
                localStorage.removeItem('description')
                setDescription(null)
            }

            if(data.role) {
                localStorage.setItem('role', data.role)
                setRole(data.role)
            } else {
                localStorage.removeItem('role')
                setRole(null)
            }

            navigate('/dashboard')
        } catch (error) {
            setError(error.message || 'Login failed')
        }
    }

    return (
        <main id="main-content" className='bg-stone-50 min-h-screen flex items-center justify-center p-4'>
            <div className="bg-white p-8 rounded-3xl shadow-sm flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center shadow-sm">
                    <Flame className='fill-current text-amber-900' aria-hidden="true" focusable="false"/>
                </div>
                <h1 className='text-3xl font-semibold mb-6'>Welcome to Homin</h1>

                {error && <div className='text-red-500 mb-4'>{error}</div>}

                <form onSubmit={handleSubmit} className='flex flex-col gap-5 w-full'>
                    <div className="flex flex-col gap-2">
                        <label htmlFor='username' className='text-sm font-semibold tracking-wide'>Username</label>
                        <div className="relative flex items-center">
                            <User className="w-5 h-5 absolute left-3 text-stone-500 pointer-events-none" aria-hidden="true" focusable="false"/>
                            <input
                                id='username'
                                type="text" 
                                placeholder='Enter your username'
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className='bg-stone-100 rounded-xl pl-11 pr-3 py-3 outline-none w-full text-stone-800 text-sm focus:ring-2 focus:ring-amber-500'
                                required
                            />
                        </div>

                        <label htmlFor="password" className="text-sm font-semibold tracking-wide">Password</label>
                        <div className="relative flex items-center">
                            <Lock className="w-5 h-5 absolute left-3 text-stone-500 pointer-events-none" aria-hidden="true" focusable="false"/>
                            <input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="bg-stone-100 rounded-xl pl-11 pr-3 py-3 outline-none w-full text-stone-800 text-sm focus:ring-2 focus:ring-amber-500"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 px-6 bg-amber-500 text-amber-900 rounded-full flex items-center justify-center gap-2 shadow-sm mt-4 cursor-pointer"
                        >
                            Login
                            <ArrowRight className="w-4 h-4" aria-hidden="true" focusable="false"/>
                        </button>
                    </div>
                </form>

                <p className="text-sm text-center mt-8">
                    Don't have an account?{" "}
                    <button
                        type="button"
                        onClick={() => navigate('/register')}
                        className="text-amber-900 font-bold cursor-pointer hover:underline"
                    >
                        Create account
                    </button>
                </p>
            </div>
        </main>
    )
}