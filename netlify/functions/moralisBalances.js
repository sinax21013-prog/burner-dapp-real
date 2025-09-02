import fetch from 'node-fetch';
export async function handler(event){
  const { chain, address } = event.queryStringParameters || {}
  const key = process.env.MORALIS_API_KEY
  if(!key) return { statusCode: 500, body: 'Missing MORALIS_API_KEY' }
  if(!chain || !address) return { statusCode: 400, body: 'Missing chain/address' }
  try{
    if(chain === 'evm'){
      const url = `https://deep-index.moralis.io/api/v2.2/${address}/erc20?chain=evm`
      const r = await fetch(url, { headers: { 'X-API-Key': key } })
      const data = await r.json()
      const tokens = (data || []).map(t => ({
        symbol: t.symbol, address: t.token_address, decimals: t.decimals,
        raw: t.balance, formatted: (Number(t.balance) / 10**t.decimals).toString()
      }))
      return { statusCode: 200, body: JSON.stringify({ tokens }) }
    }
    if(chain === 'solana'){
      const url = `https://solana-gateway.moralis.io/account/mainnet/${address}/tokens`
      const r = await fetch(url, { headers: { 'X-API-Key': key } })
      const data = await r.json()
      const tokens = (data?.tokens || []).map(t => ({
        symbol: t.symbol || 'SPL', address: t.mint, decimals: t.decimals || 9,
        raw: t.amount, formatted: (Number(t.amount) / 10**(t.decimals||9)).toString()
      }))
      return { statusCode: 200, body: JSON.stringify({ tokens }) }
    }
    return { statusCode: 400, body: 'Unsupported chain' }
  }catch(e){
    console.error(e)
    return { statusCode: 500, body: 'Failed to fetch balances' }
  }
}
