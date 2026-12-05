import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/darker-grotesque/wght.css'
import '@fontsource/be-vietnam-pro/400.css'
import '@fontsource/be-vietnam-pro/600.css'
import '@fontsource/be-vietnam-pro/700.css'
import '@fontsource/be-vietnam-pro/800.css'
import '@fontsource-variable/montserrat'
import App from './App'
import './styles/index.css'
import './styles/hub.css'
import './styles/dbc.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
