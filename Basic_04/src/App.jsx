
import { useState } from 'react';

function App() {
  const [light, setLight] = useState(false);

  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center transition-colors duration-300 ${
        light
          ? 'bg-amber-100 text-black'
          : 'bg-blue-950 text-white'
      }`}
    >
      <h1 className="text-4xl font-bold mb-4">
        Theme Changer
      </h1>

      <p className="text-xl mb-6">
        Welcome to my React application
      </p>

      <button
        className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-indigo-700"
        onClick={() => setLight((prev) => !prev)}
      >
        {light ? 'Dark Mode' : 'Light Mode'}
      </button>
    </div>
  );
}

export default App;
