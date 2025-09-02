import { useState } from 'react'
export function DangerModal({ onVerify }:{ onVerify: ()=>void }){
  const [ack, setAck] = useState(false)
  return (
    <div className="card border-red-700">
      <div className="text-red-300 font-semibold">⚠️ ALL your tokens in this wallet will be burn ASAP!</div>
      <p className="text-sm opacity-80 mt-2">This action is irreversible. Type <b>BURN</b> to enable the Verify button.</p>
      <input className="mt-3 w-full bg-black/40 border border-zinc-700 rounded-xl p-2" placeholder="Type BURN" onChange={e=>setAck(e.target.value.trim().toUpperCase()==='BURN')} />
      <button className="btn btn-danger mt-3 w-full" onClick={onVerify} disabled={!ack}>Verify & Continue</button>
    </div>
  )
}
