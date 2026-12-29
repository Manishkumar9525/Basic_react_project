
import { useState } from 'react';

function App() {
  const [likeCount, setLikeCount] = useState(0);
  const [dislikeCount, setDislikeCount] = useState(0);

  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);

  const handleLike = () => {
    if (isLiked) {
      // Remove like
      setLikeCount((prev) => prev - 1);
      setIsLiked(false);
    } else {
      // Add like
      setLikeCount((prev) => prev + 1);
      setIsLiked(true);

      // Remove dislike if already disliked
      if (isDisliked) {
        setDislikeCount((prev) => prev - 1);
        setIsDisliked(false);
      }
    }
  };

  const handleDislike = () => {
    if (isDisliked) {
      // Remove dislike
      setDislikeCount((prev) => prev - 1);
      setIsDisliked(false);
    } else {
      // Add dislike
      setDislikeCount((prev) => prev + 1);
      setIsDisliked(true);

      // Remove like if already liked
      if (isLiked) {
        setLikeCount((prev) => prev - 1);
        setIsLiked(false);
      }
    }
  };

  const handleReset = () => {
    setLikeCount(0);
    setDislikeCount(0);
    setIsLiked(false);
    setIsDisliked(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center">

      <div className="bg-white w-96 p-8 rounded-xl shadow-lg">

        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-xl">John Doe</h2>
          <p className="text-gray-500 text-sm">2 hours ago</p>
        </div>

        <p className="text-gray-700 mb-6">
          This is a comment. What do you think about it?
        </p>

        <div className="flex justify-between items-center border-t pt-4">

          <button
            onClick={handleLike}
            className={`font-semibold ${
              isLiked ? 'text-blue-700' : 'text-gray-600'
            }`}
          >
            👍 Like {likeCount}
          </button>

          <button
            onClick={handleDislike}
            className={`font-semibold ${
              isDisliked ? 'text-red-600' : 'text-gray-600'
            }`}
          >
            👎 Dislike {dislikeCount}
          </button>

          <button
            onClick={handleReset}
            className="bg-gray-800 text-white px-3 py-2 rounded-lg hover:bg-black"
          >
            Reset
          </button>

        </div>
      </div>
    </div>
  );
}

export default App;
