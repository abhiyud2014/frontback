import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function App() {
  const [message, setMessage] = useState('');

  const fetchMessage = async () => {
    const res = await fetch(`${API_URL}/api/hello`);
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-4">
      <h1 className="text-3xl font-bold text-blue-600">Vite + TailwindCSS + Node.js</h1>
      <button
        onClick={fetchMessage}
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Call Backend
      </button>
      {message && <p className="text-green-600 text-lg">{message}</p>}
    </div>
  );
}
