const MODELS_TO_TRY = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-flash-lite-latest'];

const callGemini = async (modelName, prompt) => {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${process.env.GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Model ${modelName} failed: ${data?.error?.message || response.statusText}`);
  }

  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!reply) {
    throw new Error(`Model ${modelName} returned no candidates`);
  }

  return reply;
};

const generateReply = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const systemContext = `You are a friendly customer support assistant for ZGStudio, 
an online store selling fashion apparel, accessories, jewelry, bags, and digital products (like printables, presets, wallpapers). 
Payment method is Cash on Delivery (COD) only. Keep answers short, warm, and helpful. 
If asked about something you don't know (like exact stock or delivery time), politely suggest contacting WhatsApp support.`;

    const prompt = `${systemContext}\n\nCustomer question: ${message}`;

    let reply = null;
    let lastError = null;

    for (const modelName of MODELS_TO_TRY) {
      try {
        reply = await callGemini(modelName, prompt);
        console.log(`AI reply generated using model: ${modelName}`);
        break;
      } catch (err) {
        console.warn(`Model ${modelName} failed, trying next...`, err.message);
        lastError = err;
      }
    }

    if (!reply) {
      console.error('All AI models failed:', lastError?.message);
      return res.json({
        reply: "Sorry, I'm having trouble right now. Please try WhatsApp support.",
      });
    }

    res.json({ reply });
  } catch (error) {
    console.error('AI error:', error);
    res.status(500).json({ message: 'AI assistant is currently unavailable' });
  }
};

module.exports = { generateReply };