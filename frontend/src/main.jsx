import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Footer from './Components/Footer/Footer.jsx'
import Header from './Components/Header.jsx'
import NavigationBar from './Components/NavigationBar.jsx'
import {BrowserRouter} from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  
    <BrowserRouter>
    <Header/>
    <NavigationBar/>
    <App />
    <Footer/>
    </BrowserRouter>
    
  
)
