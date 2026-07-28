export default function HeaderAndError({text, error, className = 'mb-10'}) {
    return(
        <div className={className}>
            <h1 className='text-5xl font-bold text-stone-900'>{text}</h1>
            {error && <div className='text-red-500'>{error}</div>}
        </div>
    )
}