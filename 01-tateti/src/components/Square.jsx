export const Square = ({children, isSelected, updateBoard, index})=>{
  const clase = isSelected ? 'w-24 h-24 opa bg-white flex items-center justify-center text-2xl font-bold rounded shadow opacity-100' : 'opacity-50 w-24 h-24 opa bg-white flex items-center justify-center text-2xl font-bold rounded shadow'

  const handleClick = ()=>{updateBoard(index)}

  return (
    <div onClick={handleClick} className={clase}>
      {children}
    </div>
  )
}