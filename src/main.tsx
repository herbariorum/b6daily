import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.css'
import App from './App.tsx'
import { AuthPriveder } from './contexts/Auth/AuthProvider.tsx';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthPriveder>
      <BrowserRouter >
        <App />
      </BrowserRouter >
    </AuthPriveder>
  </StrictMode>,
)
