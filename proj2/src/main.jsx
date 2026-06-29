import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './semantic/Header.jsx'
import Charter08 from './semantic/Charter08.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Header/>
  <Charter08/>
  {/* <BasicExp/> */}

  {/* <Garage/> */}
  {/* <Footer/> */}

    {/* <App /> */}
  </StrictMode>,
)
