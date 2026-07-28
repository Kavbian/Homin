import { useState, useEffect, useRef } from 'react';
import { getAvatarUrl } from '../../utils/getAvatarUrl';

export default function GameRoomChat({ room, participants, messages, socket, currentQuestion, onSubmitMessage, onVoteResolve, onBack, error }) {
    const [messageInput, setMessageInput] = useState('')
    const [isReady, setIsReady] = useState(false)
    const messagesEndRef = useRef(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    useEffect(() => {
        setIsReady(false)
    }, [currentQuestion])

    const handleMessageSubmit = (e) => {
        e.preventDefault()

        if (!messageInput.trim()) return;

        onSubmitMessage(messageInput)

        setMessageInput('')
    }

    return (
        <div className="flex w-full h-full p-4 overflow-hidden">

            {/* chat and send message field and question */}
            <div className="flex flex-col justify-between flex-1">


                {/* question */}
                <div className="flex items-center justify-center p-6 w-full max-w-5xl gap-4 mx-auto">
                    <div className="flex flex-col justify-center items-center bg-orange-400/75 rounded-2xl w-full py-6 px-8 shadow-lg text-center">
                        <div className="relative w-full flex items-center justify-center mb-4">
                            <button
                                onClick={onBack}
                                className="absolute left-0 bg-orange-300 hover:bg-orange-400 text-orange-800 font-bold px-4 py-1.5 rounded-xl text-sm shadow-xs transition cursor-pointer z-10"
                            >
                                Lobby
                            </button>

                            <div className="text-sm font-bold tracking-widest text-orange-800">CURRENT QUESTION</div>
                        </div>

                        <div className="text-3xl font-normal text-orange-950">{currentQuestion?.content}</div>
                    </div>
                </div>

                {/* messages */}
                <div className="flex flex-col gap-4 overflow-y-auto w-full px-4 mb-4 flex-grow">
                    {messages.map((m, idx) => {
                        const isUser = m.username === localStorage.getItem('username')

                        return isUser ? (
                            <div
                                key={m.id || idx}
                                className="flex flex-col items-end ml-auto max-w-[75%]"
                            >
                                <span className="text-xs text-stone-500 mr-2 mb-1">You</span>
                                <div className="bg-orange-50 text-stone-800 border border-orange-100 rounded-3xl rounded-tr-sm px-5 py-3 text-sm shadow-xs leading-relaxed">
                                    {m.content}
                                </div>
                            </div>
                        ) : (
                            <div key={m.id || idx} className="flex items-end gap-3 max-w-[75%]">
                                {/* User initials or picture avatar */}
                                <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center font-bold text-xs text-amber-950 shrink-0 overflow-hidden" aria-hidden="true">
                                    {m.avatarUrl ? (
                                        <img 
                                            src={getAvatarUrl(m.avatarUrl)} 
                                            alt={`${m.username}'s avatar`} 
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span>{m.username ? m.username[0].toUpperCase() : '?'}</span>
                                    )}
                                </div>

                                {/* Message content */}
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-stone-500 ml-2 mb-1">{m.username}</span>
                                    <div className="bg-white border border-stone-200 text-stone-850 rounded-3xl rounded-bl-sm px-5 py-3 text-sm shadow-xs leading-relaxed">
                                        {m.content}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                    <div ref={messagesEndRef} />
                </div>


                {/* send message field */}
                <div className="flex w-full px-4 items-center justify-center">
                    <form onSubmit={handleMessageSubmit} className="flex gap-2 w-full">
                        <input
                            type="text"
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            placeholder="Type your message..."
                            aria-label="Chat message"
                            className="bg-stone-100 rounded-2xl px-5 py-3 outline-none focus:ring-2 focus:ring-amber-500 flex-grow text-stone-850"
                        />

                        <button
                            type='submit'
                            className="bg-amber-900 px-6 py-3 text-white rounded-2xl text-sm font-bold hover:bg-orange-500 transition cursor-pointer shrink-0"
                        >
                            Send
                        </button>
                    </form>
                </div>
            </div>

            {/* right sidebar */}
            <div className="w-64 shrink-0 border-l border-stone-200 pl-6 flex flex-col justify-between pb-4 h-full">
                <div className="flex flex-col gap-4 overflow-y-auto">
                    <h3 className="font-bold text-lg text-stone-800">Players</h3>
                    <div className="flex flex-col gap-2">
                        {participants.map((p) => (
                            <div key={p.userId} className="flex items-center gap-2 py-1.5 px-3 rounded-xl bg-orange-100 border border-stone-100 text-stone-700 text-sm font-semibold">
                                <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-amber-950 text-xs font-bold overflow-hidden">
                                    {p.avatarUrl ? (
                                        <img
                                            src={getAvatarUrl(p.avatarUrl)}
                                            alt={p.username}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <span>{p.username ? p.username[0].toUpperCase() : '?'}</span>
                                    )}
                                </div>
                                <span>{p.username}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="pt-4 shrink-0">
                    <button
                        onClick={() => {
                            if (!isReady) {
                                onVoteResolve();
                                setIsReady(true);
                            }
                        }}
                        disabled={isReady}
                        className={`w-full font-bold py-3 rounded-full text-xs shadow-xs transition ${
                            isReady 
                                ? 'bg-amber-500 text-amber-950 cursor-default' 
                                : 'bg-stone-300 hover:bg-stone-400 text-stone-700 cursor-pointer'
                        }`}
                    >
                        {isReady ? 'Ready for Next Question ✓' : 'Ready for Next Question'}
                    </button>
                </div>
            </div>


        </div>
    )
}
