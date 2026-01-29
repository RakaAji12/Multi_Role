import { useState } from 'react'
import MainLayout from './components/MainLayout'
import { GameProvider } from './context/GameContext'

function App() {
  return (
    <div className="app-root">
      <GameProvider>
        <MainLayout />
      </GameProvider>
    </div>
  )
}

export default App
