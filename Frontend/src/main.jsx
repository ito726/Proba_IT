import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import SignUpPage from './pages/sign_up/SignUp.jsx';
import LogInPage from './pages/log_in/LogIn.jsx';
import Work_In_Progress_Page from './pages/WorkInProgress/Work_In_Progress.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      </BrowserRouter>
  </StrictMode>,

  
)
