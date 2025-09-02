import { useEffect, useState } from 'react'
import { useAccount, useWalletClient } from 'wagmi'
import { DangerModal } from './components/DangerModal'
import { ChainToggle } from './components/ChainToggle'
import { ConnectBar } from './components/ConnectBar'
import { TokenList } from './components/TokenList'
import { fetchBalances } from './lib/api'
import { burnAllErc20 } from './lib/evm'
import { burnAllSpl } from './lib/solana'

function useEvmAddress(){
  const { address, isConnected } = useAccount()
  return { address, isConnected }
}

export default function App(){
  const [chain, setChain] = useState<'evm'|'solana'>((import.meta.env.VITE_DEFAULT_CHAIN as any) || 'evm')
  const [showDanger, setShowDanger] = useState(true)
  const [tokens, setTokens] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const { data: walletClient } = useWalletClient()
  const { address, isConnected } = useEvmAddress()

  async function loadBalances(addr: string){
    setLoading(true)
    try { const data = await fetchBalances(chain, addr); setTokens(data.tokens || []) }
    finally { setLoading(false) }
  }

  useEffect(()=>{ if(isConnected && address && chain==='evm') loadBalances(address) }, [isConnected, address, chain])

  async function onVerify(){
    setShowDanger(false)
    if(chain==='evm' && address){
      await loadBalances(address)
    }
  }

  async function handleBurn(){
    if(chain==='evm'){
      if(!walletClient) return alert('Connect EVM wallet')
      const list = tokens.map((t:any)=> ({ address: t.address as `0x${string}`, decimals: t.decimals, balance: t.raw }))
      const res = await burnAllErc20(walletClient, list)
      console.log('EVM burn result', res)
      alert('Submitted EVM burns. Check console for hashes.')
    } else {
      // for Solana we'll require the web3modal solana provider to be available on window
      if(!(window as any).solanaProvider) return alert('Connect Solana wallet first')
      const owner = (window as any).solanaPublicKey
      const mints = tokens.map((t:any)=>({ mint: t.address, amount: BigInt(t.raw), decimals: t.decimals }))
      const res = await burnAllSpl((window as any).solanaProvider, owner, mints)
      console.log('Solana burn result', res)
      alert('Submitted Solana burn. Check console for signature.')
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <h1 className="text-2xl techy">Cross-Chain Token Burner</h1>
        <ChainToggle onChange={setChain} />
      </div>

      <ConnectBar chain={chain} />

      {isConnected && showDanger && (
        <DangerModal onVerify={onVerify} />
      )}

      {isConnected && !showDanger && (
        <>
          <TokenList items={tokens.map((t:any)=>({ symbol: t.symbol || 'TOKEN', balance: t.formatted, address: t.address }))} />
          <button className="btn btn-danger w-full" onClick={handleBurn}>Burn All</button>
        </>
      )}

      <footer className="opacity-60 text-xs text-center">Use at your own risk. Prefer testnets/devnet.</footer>
    </div>
  )
}
