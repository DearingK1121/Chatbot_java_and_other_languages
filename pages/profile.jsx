import { useSession } from 'next-auth/react'

export default function Profile() {
  const { data: session } = useSession()
  if (!session) return <p className="p-4">Not signed in</p>

  return (
    <div className="chat-container px-4">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <pre className="bg-white p-4 rounded">{JSON.stringify(session.user, null, 2)}</pre>
    </div>
  )
}
