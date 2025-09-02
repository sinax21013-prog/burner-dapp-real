import { useState, useEffect } from 'react'
type Chain = 'evm' | 'solana'
export function ChainToggle({ onChange }: { onChange: (c: Chain) => void }) {
  const [chain, setChain] = useState<Chain>((import.meta.env.VITE_DEFAULT_CHAIN as Chain) || 'evm')
  useEffect(() => { onChange(chain) }, [chain])
  return (
    <div className="card flex items-center gap-2">
      <span className="badge">Chain</span>
      <button className={`btn ${chain==='evm'?'border-zinc-400':''}`} onClick={()=>setChain('evm')}>EVM</button>
      <button className={`btn ${chain==='solana'?'border-zinc-400':''}`} onClick={()=>setChain('solana')}>Solana</button>
    </div>
  )
}
