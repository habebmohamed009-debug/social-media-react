import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from 'react-hot-toast'
import AuthContextProvider from './context/AuthContext.tsx'
import UserProfileContextProvider from './context/UserProfileContext.tsx'


createRoot(document.getElementById('root')!).render(
  
    <AuthContextProvider>
      <UserProfileContextProvider>
          <App />
          <Toaster/>
      </UserProfileContextProvider>
    </AuthContextProvider>
        
    
)
