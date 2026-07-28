import HeaderAndError from './HeaderAndError'
import { useState, useRef } from 'react'
import { ArrowUp } from 'lucide-react'
import { getAvatarUrl } from '../../utils/getAvatarUrl'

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

export default function GameRoomLobby({room, participants, topics, onStartGame, onSubmitTopic, isGameStarted, questions, error}) {
   const [topicInput, setTopicInput] = useState('')
   const [showScrollTop, setShowScrollTop] = useState(false)
   const scrollContainerRef = useRef(null)

   const handleScroll = (e) => {
       if (e.target.scrollTop > 200) {
           setShowScrollTop(true)
       } else {
           setShowScrollTop(false)
       }
   }

   const scrollToTop = () => {
       if (scrollContainerRef.current) {
           scrollContainerRef.current.scrollTo({
               top: 0,
               behavior: 'smooth'
           })
       }
   }

   const handleFormSubmit = (e) => {
        e.preventDefault()
        if(!topicInput.trim()) return;

        onSubmitTopic(topicInput);
        setTopicInput('')
   }
   
    return (
    <div className="relative flex flex-col h-full text-stone-800 p-8 overflow-hidden">
        
        <HeaderAndError text={room.name} error={error}/>

        {/* Scrollable Main Body */}
        <div ref={scrollContainerRef} onScroll={handleScroll} className="flex-1 overflow-y-auto pr-2 flex flex-col gap-6 pb-8">
            
            {/* 3-Column Layout */}
            <div className="flex gap-6 mb-4">
                
                {/* COLUMN 1: Gathering Area */}
                <div className="w-1/3 bg-white rounded-3xl p-6 shadow-sm border border-stone-100 flex flex-col">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        Gathering Area
                    </h2>
                    
                    {/* Loop through your `participants` state array here and render their names! */}
                    <div className="flex flex-col gap-4">
                        {participants.map(p => (
                            <div key={p.userId} className="flex items-center gap-3">
                                {/* Profile picture */}
                                <div className="w-10 h-10 rounded-full bg-amber-500 overflow-hidden">
                                    {p.avatarUrl ? (
                                        <img 
                                            src={getAvatarUrl(p.avatarUrl)} 
                                            alt="Profile picture" 
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-amber-500 flex items-center justify-center">
                                            <span className="text-white font-bold">{p.username[0]}</span>
                                        </div>
                                    )}
                                </div>
                                <span className="font-semibold text-sm">{p.username}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* COLUMN 2: Topics of Interest */}
                <div className="w-1/3 bg-white rounded-3xl p-6 shadow-sm border border-stone-100 flex flex-col">
                    <h2 className="text-xl font-bold mb-6">Topics of Interest</h2>
                    <p className="text-sm text-stone-600 mb-4">Drop a word or phrase to shape the conversation.</p>

                    <form
                        onSubmit={handleFormSubmit}
                        className='flex gap-2 w-full'
                    >
                        <input
                            type="text"
                            value={topicInput}
                            onChange={(e) => setTopicInput(e.target.value)}
                            placeholder="Type a topic you're interested in..."
                            aria-label="Topic"
                            className="bg-stone-100 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-amber-500 flex-grow text-stone-850"
                        />

                        <button
                            type='submit'
                            className='bg-stone-900 px-4 py-2 text-white rounded-full text-sm font-bold hover:bg-stone-800 transition cursor-pointer shrink-0'
                        >
                            Add
                        </button>
                    </form>
                    
                    <div className="flex flex-wrap gap-2 mt-6">
                        {topics.map((t, idx) => {
                            const color = colors[(t.id || idx) % colors.length]
                            return (
                                <div
                                    key={t.id || idx}
                                    className={`${color} text-xs px-4 py-2 rounded-full font-semibold`}
                                >
                                    {t.topic}
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* COLUMN 3: Spark Prompt (The Big Orange Panel) */}
                <div className="w-1/3 flex flex-col gap-6">
                    <div className="flex-1 bg-orange-500 text-orange-50 rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-md">
                        <span className="text-xs font-bold tracking-widest text-orange-900 mb-4">SPARK PROMPT</span>
                        <h2 className="text-3xl font-bold text-orange-950">
                            "What's a memory that feels like warm sunshine?"
                        </h2>
                        {/* Add a 'New Spark' refresh button here */}
                    </div>
                    
                    {/* Start Game Button */}
                    <button onClick={onStartGame} className="w-full bg-amber-500 text-amber-950 font-bold text-xl py-4 rounded-full shadow-sm hover:bg-amber-600 transition cursor-pointer">
                        {isGameStarted ? 'Continue' : 'Start Game'}
                    </button>
                </div>

            </div>

            {questions && questions.length > 0 && (
                <div className="flex flex-col w-full gap-3">
                    <h2 className="text-4xl font-bold mb-5">Questions</h2>
                    <div className="flex justify-between px-8 font-bold mb-2">
                        <span className="flex-9/10">Question</span>
                        <span className="flex-1/10 text-center">Status</span>
                    </div>
                    
                    <div className="flex flex-col gap-3">
                        {[...questions]
                            .sort((a, b) => {
                                if (a.status === 'resolved' && b.status !== 'resolved') return 1;
                                if (a.status !== 'resolved' && b.status === 'resolved') return -1;
                                return 0;
                            })
                            .map(q => {
                                const isResolved = q.status === 'resolved';
                                return (
                                    <div 
                                        key={q.id} 
                                        className={`flex items-center rounded-3xl p-6 shadow-sm transition-all duration-300 ${
                                            isResolved 
                                                ? 'bg-stone-100/60 border border-stone-200/50' 
                                                : 'bg-orange-100/55'
                                        }`}
                                    >
                                        <span className={`flex-9/10 text-xl font-semibold ${
                                            isResolved ? 'text-stone-400 line-through decoration-stone-300' : 'text-orange-900'
                                        }`}>
                                            {q.content}
                                        </span>
                                        <span className={`flex-1/10 text-center text-sm font-semibold uppercase tracking-wider ${
                                            isResolved ? 'text-stone-400' : 'text-orange-950'
                                        }`}>
                                            {q.status}
                                        </span>
                                    </div>
                                )
                            })}
                    </div>
                </div>
            )}
        </div>

        {showScrollTop && (
            <button
                onClick={scrollToTop}
                className="absolute bottom-8 right-8 bg-amber-500 hover:bg-amber-600 text-amber-950 p-4 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all cursor-pointer z-20 flex items-center justify-center"
                aria-label="Scroll to top"
            >
                <ArrowUp className="w-6 h-6" />
            </button>
        )}
    </div>)
}