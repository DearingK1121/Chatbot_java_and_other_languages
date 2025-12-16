import { useState } from 'react'
import { useSession, signIn, signOut } from 'next-auth/react'

export default function Home() {
  const { data: session } = useSession()
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  async function sendMessage(e) {
    e.preventDefault()
    if (!message.trim()) return
    const userMsg = { from: 'user', text: message }
    setMessages((m) => [...m, userMsg])
    setMessage('')
    setLoading(true)
    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg.text })
      })
      if (!resp.ok) {
        const err = await resp.json()
        setMessages((m) => [...m, { from: 'bot', text: 'Error: ' + (err?.error || 'unknown') }])
        return
      }
      const data = await resp.json()
      setMessages((m) => [...m, { from: 'bot', text: data.reply }])
    } catch (err) {
      setMessages((m) => [...m, { from: 'bot', text: 'Network error' }])
    } finally {
      setLoading(false)
    }
  }

  if (!session) {
    return (
      <div className="chat-container px-4">
        <h1 className="text-2xl font-bold mb-4">Chatbot Demo</h1>
        <p className="mb-4">You must sign in to use the chat.</p>
        <button className="btn" onClick={() => signIn()}>Sign in</button>
      </div>
    )
  }

  return (
    <div className="chat-container px-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Chatbot</h1>
        <div>
          <span className="mr-4">{session.user?.name}</span>
          <button className="mr-2" onClick={() => signOut()}>Sign out</button>
        </div>
      </div>

      <div className="mb-4 border rounded p-4 h-72 overflow-auto bg-white">
        {messages.length === 0 && <p className="text-sm text-gray-500">No messages yet — try asking something.</p>}
        <ul>
          {messages.map((m, i) => (
            <li key={i} className={`mb-3 ${m.from === 'user' ? 'text-right' : 'text-left'}`}>
              <div className={`inline-block px-3 py-2 rounded ${m.from === 'user' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                {m.text}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={sendMessage} className="flex gap-2">
        <input className="flex-1 p-2 border rounded" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a message..." />
        <button className="px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>{loading ? '...' : 'Send'}</button>
      </form>
    </div>
  )
}
