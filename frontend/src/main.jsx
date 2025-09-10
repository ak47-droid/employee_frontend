import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import AuthContext from './context/authContext.jsx'



createRoot(document.getElementById('root')).render(
  <AuthContext>
    <App />
  </AuthContext>
    
  
)
