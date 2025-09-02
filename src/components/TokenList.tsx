export function TokenList({ items }:{ items: {symbol:string; balance:string; address:string}[] }){
  if(!items?.length) return <div className="card">No tokens found.</div>
  return (
    <div className="card">
      <div className="mb-2 font-medium">Tokens to burn</div>
      <div className="grid-fit">
        {items.map((t)=> (
          <div key={t.address} className="border border-zinc-800 rounded-xl p-3">
            <div className="text-sm opacity-70">{t.symbol}</div>
            <div className="text-lg">{t.balance}</div>
            <div className="text-xs opacity-60 break-all">{t.address}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
