"use client"
import BattleNet from "next-auth/providers/battlenet";
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react"

function RealHome() {
  const session= useSession();
  return <div>
    {session.status==="authenticated"&& <button onClick={()=>signOut()}>Log Out</button>}
    {session.status==="unauthenticated"&& <button onClick={()=>signIn()}>Sign In</button>}
    
  </div>
}

export default function Home() {
  return<SessionProvider>
    <RealHome/>
  </SessionProvider>
}
