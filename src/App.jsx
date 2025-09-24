import React from 'react'
import Sidebar from './components/Sidebar/Sidebar'
import Main from './components/Main/Main'
import ContextProvider from './context/context'
import './components/App/app.css';

function App() {
  return (
    <ContextProvider>
      <div className="app">
        <Sidebar />
        <Main />
      </div>
    </ContextProvider>
  )
}

export default App