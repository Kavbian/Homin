import { register } from '../services/apiService.js'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Flame, Lock, ArrowRight } from 'lucide-react'

export default function Register() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        document.title = 'Register - Homin'
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        try {
            const data = await register(username, email, password)
            localStorage.setItem('token', data.token)
            localStorage.setItem('username', data.username)

            navigate('/lobby')
        } catch (error) {
            setError(error.message || 'Register failed')
        }
    }

    return (
        <main id="main-content" className='bg-stone-50 min-h-screen flex items-center justify-center p-4'>
            <div className="bg-white p-8 rounded-3xl shadow-sm flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center shadow-sm">
                    <Flame className='fill-current text-amber-900' aria-hidden="true" focusable="false"/>
                </div>
                <h1 className='text-3xl font-semibold mb-6'>Create an Account</h1>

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

                        <label htmlFor='email' className='text-sm font-semibold tracking-wide'>Email</label>
                        <div className="relative flex items-center">
                            <User className="w-5 h-5 absolute left-3 text-stone-500 pointer-events-none" aria-hidden="true" focusable="false"/>
                            <input
                                id='email'
                                type="email" 
                                placeholder='Enter your email'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                            Register
                            <ArrowRight className="w-4 h-4" aria-hidden="true" focusable="false"/>
                        </button>
                    </div>
                </form>

                <p className="text-sm text-center mt-8">
                    Already have an account?{" "}
                    <button
                        type="button"
                        onClick={() => navigate('/login')}
                        className="text-amber-900 font-bold cursor-pointer hover:underline"
                    >
                        Login
                    </button>
                </p>
            </div>
        </main>
    )
}