import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HeaderAndError from "../components/HeaderAndError";
import { uploadAvatar } from "../services/apiService";
import { LogOut } from "lucide-react";

import { useAuth } from "../contexts/AuthContext";

export default function Profile() {
    const navigate = useNavigate()
    const fileInputRef = useRef(null)
    const { avatarUrl, setAvatarUrl, email, setEmail, description, setDescription } = useAuth()
    const [avatarPreview, setAvatarPreview] = useState(null)
    const [error, setError] = useState([])

    useEffect(() => {
        document.title = 'Profile - Homin'
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('username')
        localStorage.removeItem('avatarUrl')
        setAvatarUrl(null)
        localStorage.removeItem('email')
        setEmail(null)
        localStorage.removeItem('description')
        setDescription(null)
        navigate('/login')
    }

    const handleFileChange = async (e) => {
        const file = e.target.files[0]
        if(!file) return;

        setAvatarPreview(URL.createObjectURL(file))

        const formData = new FormData()
        formData.append('avatar', file)

        try {
            const response = await uploadAvatar(formData)
            const fullImageUrl = `${import.meta.env.VITE_BASE_URL}${response.avatarUrl}`;
            setAvatarUrl(fullImageUrl);
            localStorage.setItem('avatarUrl', fullImageUrl);
            
            console.log('Avatar uploaded successfully!', response)
        } catch (error) {
            console.log('Upload failed', error)
        }
    }

    return(
        <div className='flex flex-col h-screen'>
            <div className="flex justify-between items-center mb-10">
                <HeaderAndError text="Profile" className="mb-0" />
                <button
                    onClick={handleLogout}
                    className="flex items-center mt-2 gap-2 bg-red-500 text-red-950 px-4 py-2 rounded-full font-semibold shadow-sm hover:bg-red-400 transition"
                >
                    <LogOut className="w-5 h-5" />
                    Logout
                </button>
            </div>

            <div className="bg-orange-100 border border-stone-300 rounded-3xl px-10 py-8">
                <div className="flex gap-4">
                    {/* Avatar */}
                    <div
                        className="bg-orange-800 w-20 h-20 rounded-full flex items-center justify-center cursor-pointer overflow-hidden"
                        onClick={() => fileInputRef.current.click()}
                    >
                        {(avatarPreview || avatarUrl) ? (
                            <img
                                src={avatarPreview || avatarUrl}
                                alt="Avatar Preview"
                                className='w-full h-full object-cover'
                            />
                        ) : (
                            <span className='text-white text-xs text-center font-semibold'>
                                Upload
                            </span>
                        )}

                    </div>

                    <input 
                        type="file"
                        accept="image/*"
                        className='hidden'
                        ref={fileInputRef}
                        onChange={handleFileChange}
                    />

                    <div className="flex flex-col">
                        <span className='text-4xl text-orange-900 font-bold'>{localStorage.getItem('username')}</span>
                        <span className="text-orange-500 font-semibold">{email || 'No email provided'}</span>
                    </div>

                </div>

                {description && (
                    <p className="mt-4 text-stone-600 text-xl">
                        {description}
                    </p>
                )}
            </div>
        </div>
    )
}