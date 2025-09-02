import { erc20Abi } from 'viem/abi'
const burnAddress = '0x000000000000000000000000000000000000dEaD'
export async function burnAllErc20(walletClient: any, tokens: {address: string, decimals:number, balance:string}[]){
  const enable = (import.meta.env.VITE_ENABLE_BURN === 'true')
  if(!enable) { console.warn('[SIMULATION] EVM burn disabled. Would burn:', tokens); return { simulated: true } }
  const results = []
  for(const t of tokens){
    if(Number(t.balance) <= 0) continue
    try{
      const hash = await walletClient.writeContract({
        address: t.address,
        abi: erc20Abi,
        functionName: 'transfer',
        args: [burnAddress, BigInt(t.balance)],
      })
      results.push({ token: t.address, hash })
    }catch(e){
      console.error('Transfer failed for', t.address, e)
    }
  }
  return { results }
}
