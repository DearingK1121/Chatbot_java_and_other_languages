import { useEffect } from 'react'
import { signOut } from 'next-auth/react'

export default function Logout() {
  useEffect(() => { signOut() }, [])
  return <p className="p-4">Signing out…</p>
}
