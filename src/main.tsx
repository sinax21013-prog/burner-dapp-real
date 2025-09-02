import React from 'react'
import ReactDOM from 'react-dom/client'
import './styles/index.css'
import App from './App'
import { EvmProvider } from './providers/EvmProvider'
import { SolanaProvider } from './providers/SolanaProvider'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <EvmProvider>
      <SolanaProvider>
        <App />
      </SolanaProvider>
    </EvmProvider>
  </React.StrictMode>
)
