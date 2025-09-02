import { ReactNode } from 'react'
import { createWeb3Modal } from '@web3modal/solana'
const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID as string
const rpcUrl = import.meta.env.VITE_SOLANA_RPC as string
createWeb3Modal({
  projectId,
  metadata: {
    name: 'Cross-Chain Token Burner', description: 'Burn tokens — EVM & Solana',
    url: 'https://example.netlify.app', icons: ['https://avatars.githubusercontent.com/u/37784886']
  },
  chains: [{ id: 'solana', rpcUrl }]
})
export const SolanaProvider = ({ children }: { children: ReactNode }) => (<>{children}</>)
