import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-blue-600 mb-2">Vite + React + Tailwind</h1>
        <p className="text-gray-600">Built with TypeScript and modern tooling.</p>
      </header>

      <div className="bg-white p-6 rounded-xl shadow-lg text-center">
        <button
          onClick={() => setCount((count) => count + 1)}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded transition-colors"
        >
          Count is {count}
        </button>
        <p className="mt-4 text-gray-500 text-sm">
          Edit <code className="bg-gray-200 px-1 rounded">src/App.tsx</code> to test HMR
        </p>
      </div>

      <footer className="mt-12 text-gray-400 text-sm">
        Click on the Vite and React logos to learn more
      </footer>
    </div>
  )
}

export default App
