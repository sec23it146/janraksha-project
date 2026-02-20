import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { LangProvider } from './lib/lang-context.tsx'

createRoot(document.getElementById('root')!).render(
  <LangProvider>
    <App />
  </LangProvider>
)
