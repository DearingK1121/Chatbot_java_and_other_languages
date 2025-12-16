// Simple smoke test that calls OpenAI (server-side) if OPENAI_API_KEY is present.
// This script is safe to run in CI when OPENAI_API_KEY is provided as a secret.

const { Configuration, OpenAIApi } = require('openai')

async function main() {
  const key = process.env.OPENAI_API_KEY
  if (!key) {
    console.log('OPENAI_API_KEY not set — skipping smoke test.')
    process.exit(0)
  }

  const cfg = new Configuration({ apiKey: key })
  const client = new OpenAIApi(cfg)

  try {
    const resp = await client.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: 'Say hi in one word.' }],
      max_tokens: 10
    })
    const reply = resp.data.choices?.[0]?.message?.content || ''
    console.log('OpenAI reply:', reply.trim())
    console.log('Smoke test succeeded')
    process.exit(0)
  } catch (err) {
    console.error('Smoke test failed:', err?.response?.data || err.message || err)
    process.exit(2)
  }
}

main()
