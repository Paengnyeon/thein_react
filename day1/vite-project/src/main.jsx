import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './assets/semantic/Header.jsx'
import Section from './assets/semantic/Section.jsx'
import Section2 from './assets/semantic/Section2.jsx'
import Footer from './assets/semantic/footer.jsx'
import Car1 from './assets/semantic/Car1.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header/>
    {/* <Garage/> */}
    <Car1 color="red"/>
    <Car1 color="blue"/>
    <Car1 color="green"/>
    {/* <Section />
    <Section2/> */}
    <Footer />
    {/* <Myapp />
<App /> */}
  </StrictMode>,
)
