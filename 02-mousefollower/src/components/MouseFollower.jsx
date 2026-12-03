export const MouseFollower = ({ position = [] })=>{
    return(
        <>
            <div 
                className='absolute -top-5 -left-5 w-10 h-10 opacity-60 blur-xs bg-blue-600 rounded-full'
                style={{ transform: `translate(${position[0].x}px, ${position[0].y}px)` }}
            ></div>
            <div 
                className='absolute -top-4 -left-4 w-8 h-8 opacity-40 blur-xs bg-blue-600 rounded-full'
                style={{ transform: `translate(${position[1].x}px, ${position[1].y}px)` }}
            ></div>
            <div 
                className='absolute -top-2 -left-2 w-4 h-4 opacity-40 blur-xs bg-blue-600 rounded-full'
                style={{ transform: `translate(${position[2].x}px, ${position[2].y}px)` }}
            ></div>
        </>
    )
}