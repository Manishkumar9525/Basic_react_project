import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [show, setshow] = useState(false)
  const [password,setpassword]=useState("")

  return (
    <>
      <div className='bg-amber-200 p-4 text-2xl font-bold'>
        in this we just create the input and a button which show password and hide the password
      </div>
       <br />
       <br />

     <div>
      <div>
        <label htmlFor="">Enter your password:
        </label>
        <input type={show?'text':'password'}
         placeholder='Enter your password'
         value={password}
         onChange={(e)=>{
          setpassword(e.target.value)
         }} 
         className='border gap-y-4 ml-5' 
         />

      </div>
      <br />
       <button onClick={()=>{
        setshow(!show)
       }} className='border p-1 bg-blue-500 text-white'>{show?"hide ":"show "}Password</button>
      
     </div>



    </>
  )
}

export default App
