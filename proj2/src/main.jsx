import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Footer from './semantic/Footer.jsx'
import Garage from './semantic/Garage.jsx'
import Header from './semantic/Header.jsx'
import BasicExp from './semantic/BasicExp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Header/>
  <BasicExp/>

  <Garage/>
  <Footer/>

    {/* <App /> */}
  </StrictMode>,
)
