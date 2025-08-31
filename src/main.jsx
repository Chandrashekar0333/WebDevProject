
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import App from './App'
import { GoogleOAuthProvider } from '@react-oauth/google'

createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId="88846516320-oed3t0o4vgif5chq96i84utufk0qfc05.apps.googleusercontent.com">
    
      <App />
   
  </GoogleOAuthProvider>
)
