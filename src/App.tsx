import React from 'react'

const App = () => {
  return (
    // App.tsx mein existing code ke saath add karo
<div className="min-h-screen bg-gray-100 p-8">
  <div className="max-w-4xl mx-auto">
    <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
      🎉 FluxUI with Tailwind CSS
    </h1>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-green-600">Success!</h2>
        <p className="text-gray-600 mt-2">Tailwind CSS is properly configured</p>
        <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          Green Button
        </button>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-red-600">Danger Zone</h2>
        <p className="text-gray-600 mt-2">Test different styles</p>
        <button className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
          Red Button
        </button>
      </div>
    </div>
  </div>
</div>
  )
}

export default App