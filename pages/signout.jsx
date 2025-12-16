import { signOut } from 'next-auth/react'

export default function SignOutPage() {
  return (
    <div className="chat-container px-4">
      <h1 className="text-2xl font-bold mb-4">Sign out</h1>
      <p className="mb-4">Click the button below to sign out.</p>
      <button onClick={() => signOut()} className="px-4 py-2 bg-red-600 text-white rounded">Sign out</button>
    </div>
  )
}
