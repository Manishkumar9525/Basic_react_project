import { useEffect, useState } from 'react'


function App() {
 const [time,setTime]=useState(new Date());

 useEffect(() => {

  const timer = setInterval(() => {
    setTime(new Date());
  }, 1000);

  return () => {
    clearInterval(timer);
  };

}, []);
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center">

      <h1 className="text-4xl font-bold mb-6">
        Digital Clock
      </h1>

      <h2 className="text-5xl font-bold">
        {time.toLocaleTimeString()}
      </h2>
        <p className="text-xl mt-4 text-gray-400">
      {time.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      })}
            </p>
    </div>
  );
}

export default App
