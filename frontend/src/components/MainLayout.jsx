import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Plus, Globe, User, Flame } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function MainLayout() {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeRoom, setActiveRoom] = useState(null);
    const { avatarUrl, role } = useAuth();

    const isGameRoom = location.pathname.startsWith('/room/')

    return (
        <div className="min-h-screen flex text-stone-800">

            {/* LEFT SIDEBAR */}
            <div className="w-64 p-6 flex flex-col border-r border-stone-100 shrink-0 bg-stone-100">

                <div className="flex items-center gap-3 mb-10">
                    <Flame className="w-10 h-10 fill-current text-amber-900" />
                    <h1 className="text-amber-900 font-bold text-3xl leading-tight">Homin</h1>
                </div>

                {/* Create room button */}
                <button
                    className={`w-full bg-amber-900 text-white rounded-xl py-3 px-4 font-semibold flex items-center justify-center gap-2 hover:bg-orange-500 transition ${activeRoom ? 'mb-4' : 'mb-8'}`}
                    onClick={() => navigate('/create-room')}
                >
                    <Plus className="w-5 h-5" />
                    Create New Room
                </button>

                {/* Active Game Room Display */}
                {activeRoom && (
                    <button
                        onClick={() => navigate(`/room/${activeRoom.id}`)}
                        className={`mb-8 p-4 text-left border rounded-2xl flex flex-col gap-2 transition w-full cursor-pointer ${isGameRoom && location.pathname === `/room/${activeRoom.id}`
                                ? 'bg-orange-200 border-orange-300 pointer-events-none'
                                : 'bg-orange-100/70 hover:bg-orange-200/80 border-orange-200/50'
                            }`}
                    >
                        <span className="text-[10px] font-bold tracking-widest text-orange-800 uppercase">
                            {isGameRoom && location.pathname === `/room/${activeRoom.id}` ? 'Current Room' : 'Active Room'}
                        </span>
                        <div className="flex items-center gap-2 text-orange-950 font-bold text-lg w-full">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0"></span>
                            <span className="truncate">{activeRoom.name}</span>
                        </div>
                    </button>
                )}

                {/* Navigation Links */}
                <nav className="flex flex-col gap-2">
                    {/* Global lobby */}
                    <button
                        onClick={() => navigate('/dashboard')}
                        className={`flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl font-semibold transition ${location.pathname === '/dashboard' ? 'bg-stone-200 hover:bg-stone-300' : 'bg-stone-100 hover:bg-stone-300'}`}
                    >
                        <Globe className="w-5 h-5" />
                        Global Lobby
                    </button>

                    {/* Profile? */}
                    <button
                        onClick={() => navigate('/profile')}
                        className={`flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl font-semibold transition ${location.pathname === '/profile' ? 'bg-stone-200 hover:bg-stone-300' : 'bg-stone-100 hover:bg-stone-300'}`}
                    >
                        <User className="w-5 h-5" />
                        Profile
                    </button>

                    {/* Admin */}
                    {role === 'admin' && (
                        <button
                            onClick={() => navigate('/admin')}
                            className={`flex items-center gap-3 px-4 py-3 cursor-pointer rounded-xl font-semibold transition ${location.pathname === '/admin' ? 'bg-amber-100 hover:bg-amber-200 text-amber-900' : 'bg-stone-100 hover:bg-stone-300'}`}
                        >
                            <User className="w-5 h-5" />
                            Admin
                        </button>
                    )}
                </nav>

                {/* Profile widget */}
                <div
                    onClick={() => navigate('/profile')}
                    className="mt-auto flex items-center hover:bg-stone-200 rounded-xl cursor-pointer gap-3 p-3"
                >
                    {/* Profile picture */}
                    <div className="w-12 h-12 flex justify-center items-center rounded-full bg-amber-900 overflow-hidden shrink-0">
                        {avatarUrl ? (
                            <img 
                                src={avatarUrl} 
                                alt="Profile picture" 
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <User className='w-6 h-6 text-white fill-current' />
                        )}
                    </div>

                    {/* Username */}
                    <div className="text-xl font-semibold truncate">
                        {localStorage.getItem('username')}
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div id="main-content" className={`flex-1 flex flex-col h-screen overflow-hidden bg-gradient-to-bl from-stone-50 to-white ${isGameRoom ? '' : 'py-8 px-18 overflow-y-auto'}`}>
                <Outlet context={{ setActiveRoom }} />
            </div>

        </div>
    );
}
