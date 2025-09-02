import { Connection, PublicKey, Transaction } from '@solana/web3.js'
import { getAssociatedTokenAddress, createTransferInstruction } from '@solana/spl-token'
export const INCINERATOR = new PublicKey('1nc1nerator11111111111111111111111111111111')
export async function burnAllSpl(provider: any, owner: PublicKey, mints: {mint:string, amount: bigint, decimals: number}[]){
  const enable = (import.meta.env.VITE_ENABLE_BURN === 'true')
  const connection = new Connection(import.meta.env.VITE_SOLANA_RPC as string, 'confirmed')
  const tx = new Transaction()
  for(const t of mints){
    if(t.amount === 0n) continue
    const mint = new PublicKey(t.mint)
    const ata = await getAssociatedTokenAddress(mint, owner)
    const targetAta = await getAssociatedTokenAddress(mint, INCINERATOR, true)
    const ix = createTransferInstruction(ata, targetAta, owner, t.amount)
    tx.add(ix)
  }
  if(!enable){ console.warn('[SIMULATION] Solana burn disabled. Would submit tx:', tx); return { simulated: true } }
  // provider must provide signAndSendTransaction or a similar method (web3modal solana provider)
  const { signature } = await provider.signAndSendTransaction(tx)
  return { signature }
}
