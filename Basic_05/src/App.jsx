import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  const[text,settext]=useState("");
  function textHandler(e){
    settext(e.target.value);
  }
  const textCount=text.length;
  const remaining=100-textCount;

  return (
   <div className='bg-amber-200 min-h-screen w-full flex justify-center items-center '>
       <div className='border  flex flex-col justify-center p-6 gap-y-4 bg-blue-400 border-4 rounded-3xl'>
        <h1 className='text-2xl text-center font-bold'>Character Counter</h1>
        <textarea name="" id="" placeholder='     Write some text ' className='border  rounded h-60 ' onChange={textHandler} value={text} maxLength={100}></textarea>
        <div className='flex justify-between gap-x-5.5'>
          <p>Total Character :{ textCount} </p>
          <p>Remaining Character : {remaining}</p>
        </div>
          {
            textCount==100 && (
              <p className='text-red-400 text-center mt-3'>Character limit reached!!!</p>
            )
          }
       </div>

    </div>
  );
}

export default App
