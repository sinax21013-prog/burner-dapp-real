import React from 'react'
import { WagmiConfig } from 'wagmi'
import { sepolia, mainnet } from 'wagmi/chains'
import { defaultWagmiConfig, createWeb3Modal } from '@web3modal/wagmi/react'
const projectId = import.meta.env.VITE_WALLETCONNECT_PROJECT_ID as string
const chainIdHex = (import.meta.env.VITE_EVM_CHAIN_ID as string) || '0xaa36a7'
const chains = chainIdHex === '0x1' ? [mainnet] : [sepolia]
const wagmiConfig = defaultWagmiConfig({ chains, projectId, metadata: {
  name: 'Cross-Chain Token Burner', description: 'Burn tokens — EVM & Solana',
  url: 'https://example.netlify.app', icons: ['https://avatars.githubusercontent.com/u/37784886']
}})
createWeb3Modal({ wagmiConfig, projectId, chains })
export const EvmProvider = ({ children }: { children: React.ReactNode }) => (
  <WagmiConfig config={wagmiConfig}>{children}</WagmiConfig>
)
