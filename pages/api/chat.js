import { getServerSession } from 'next-auth/next'
import { authOptions } from './auth/[...nextauth]'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const session = await getServerSession(req, res, authOptions)
  if (!session) return res.status(401).json({ error: 'Unauthorized' })

  const { message } = req.body || {}
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Missing message' })
  }

  try {
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are a helpful assistant.' },
          { role: 'user', content: message }
        ],
        max_tokens: 600
      })
    })

    if (!resp.ok) {
      const text = await resp.text()
      return res.status(502).json({ error: 'OpenAI error', details: text })
    }

    const data = await resp.json()
    const reply = data.choices?.[0]?.message?.content ?? data.choices?.[0]?.text ?? ''
    return res.status(200).json({ reply })
  } catch (err) {
    console.error('chat error', err)
    return res.status(500).json({ error: 'Server error' })
  }
}
