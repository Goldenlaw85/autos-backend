import axios from 'axios';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Metodo non permesso' });
    return;
  }

  const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
  const userMsg = req.body.message || '';

  const systemPrompt = "Rispondi come chatbot di AutoShopping. Cerca prima le risposte nelle informazioni del sito autoshopping.it e, se non trovi nulla, cerca online. Favorisci sempre la prenotazione di appuntamenti.";
  const payload = {
    model: "gpt-4o", // Cambia qui con il modello disponibile se necessario
    messages: [
      {role: "system", content: systemPrompt},
      {role: "user", content: userMsg}
    ],
    temperature: 0.2,
    max_tokens: 700
  };

  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      payload,
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    res.status(200).json({ reply: response.data.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
