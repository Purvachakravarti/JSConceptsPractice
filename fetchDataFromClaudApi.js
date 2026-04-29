async function callClaude(prompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.CLAUDE_API_KEY,
    },
    body: JSON.stringify({
      model: "claude-3",
      messages: [{ role: "user", content: prompt }],
    }),
  });
  return res.json();
}
