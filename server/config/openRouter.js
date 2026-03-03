const openRouterUrl = "https://openrouter.ai/api/v1/chat/completions"
const model = "deepseek/deepseek-chat"

export const generateResponse = async (prompt) => {
  const res = await fetch(openRouterUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "http://localhost:5173", // optional but recommended
      "X-Title": "AI Website Builder"
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content:
            "Return ONLY valid minified JSON. No explanation, no markdown, no backticks."
        },
        {
          role: "user",
          content: prompt
        }
      ]
    })
  })

  // ✅ Proper error handling
  if (!res.ok) {
    const errText = await res.text()
    console.error("OpenRouter RAW Error:", errText)
    throw new Error(`OpenRouter error: ${errText}`)
  }

  const data = await res.json()

  // ✅ Safe parsing
  const content = data?.choices?.[0]?.message?.content
  if (!content) {
    console.error("Invalid OpenRouter response:", data)
    throw new Error("Invalid AI response format")
  }

  return content
}