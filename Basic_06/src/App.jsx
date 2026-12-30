import { useState } from 'react'
import { FaHeart, FaRegHeart } from "react-icons/fa";
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [isLiked, setIsLiked]=useState(false)
  function ClickHandler(){
         if(!isLiked){
          setCount((pre)=>pre+1);
          setIsLiked(true);
         }else{
           setCount((pre)=>pre-1);
          setIsLiked(false);
         }
  }

  return (
   <div className='bg-amber-300 w-full min-h-screen flex justify-center items-center'>
              <div className='w-80 border h-60 flex justify-center items-center bg-gray-600 rounded-2xl'>
                       <div className='flex bg--500 bg-white rounded'>
                        <button className='flex items-center gap-2 text-red-500 text-xl  p-2 ' onClick={ClickHandler}> {isLiked ? <FaHeart /> : <FaRegHeart />}
                       {isLiked ? "Liked" : "Like"}</button>
                     <div className='border-l  w-10 text-center p-2 text-[18px]'>{count}</div>
                       </div>
                    
             
              </div>
   </div>
  )
}

export default App
