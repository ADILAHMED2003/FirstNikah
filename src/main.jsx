// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
// import Login from './LoginPage'
// import Nikkah from './nikah'
// import Calculator from './calc'
// import Hook from './usestate'
// import Dragging from './appp'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <Hook/> */}
    {/* <Dragging /> */}
  </StrictMode>,
)
