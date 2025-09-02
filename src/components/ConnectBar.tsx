import React from 'react'
import { useAccount } from 'wagmi'
export function ConnectBar({ chain }: { chain: 'evm'|'solana' }) {
  const { address, isConnected } = useAccount()
  return (
    <div className="card flex items-center justify-between gap-4">
      <div className="techy text-sm opacity-70">{chain.toUpperCase()} Wallet</div>
      {/* web3modal's <w3m-button /> is injected by @web3modal/wagmi / @web3modal/solana */}
      <w3m-button balance="show" />
    </div>
  )
}
