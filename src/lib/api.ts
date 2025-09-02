export async function fetchBalances(chain: 'evm'|'solana', address: string){
  const r = await fetch(`/.netlify/functions/moralisBalances?chain=${chain}&address=${address}`)
  if(!r.ok) throw new Error('Failed to fetch balances')
  return r.json()
}
