import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Nav from './components/nav/nav.jsx'
import Hero from './components/Hero/Hero.jsx'
import Topbody from './components/Topbody/Topbody.jsx'
import Middlebody from './components/Middlebody/Middlebody.jsx'
import Downbody from './components/Downbody/Downbody.jsx'
import Tour from './components/Tour/Tour.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Nav />
    <Hero />
    <Topbody />
    <Middlebody />
    <Downbody />
    <Tour />
  </StrictMode>,
)
