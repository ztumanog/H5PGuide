import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx' // Eğer ana bileşeninizin adı farklıysa (örn: UniversalStudio) App yerine onu import edin
import './index.css' // Varsa ana CSS/Tailwind dosyanız

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)