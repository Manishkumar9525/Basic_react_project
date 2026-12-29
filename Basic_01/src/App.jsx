
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-slate-100">

      <h1 className="bg-blue-700 text-white text-3xl font-bold p-6 text-center shadow-lg">
        Counter Game
      </h1>

      <div className="flex flex-col items-center justify-center mt-24 gap-6">

        <div className="flex items-center gap-4">

          <button
            className="bg-blue-600 text-white text-3xl font-bold w-14 h-14 rounded-xl hover:bg-blue-700 transition"
            onClick={() => setCount(c => c + 1)}
          >
            +
          </button>

          <div className="text-4xl font-bold w-28 h-16 flex items-center justify-center bg-white rounded-xl shadow-md">
            {count}
          </div>

          <button
            className="bg-red-500 text-white text-3xl font-bold w-14 h-14 rounded-xl hover:bg-red-600 transition"
            onClick={() => setCount(c => c - 1)}
          >
            -
          </button>

        </div>

        <button
          className="bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-black transition"
          onClick={() => setCount(0)}
        >
          Reset
        </button>

        {count > 10 && (
          <p className="text-green-600 font-bold">
            You reached 10+!
          </p>
        )}

        {count < 0 && (
          <p className="text-red-600 font-bold">
            Negative number!
          </p>
        )}

      </div>
    </div>
  );
}

export default App;
