import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './semantic/Header.jsx'
import Footer from './semantic/Footer.jsx'
import MyUseState from './semantic/MyUseState.jsx'
import Myapp from './semantic/Myapp.jsx'
import Game from './semantic/tiktaktok/Game.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Header/>
    <Game/>
    
    {/* <MyUseState/> */}
    {/* <Myapp/> */}
    <Footer/>
    
  </StrictMode>
)
