import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client
// Note: We create a new instance per call or maintain a singleton if the key doesn't change.
// For safety in this demo, we'll instantiate inside the function or lazily.

export const generateIceAssistantResponse = async (userPrompt: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I can't connect to the Arctic server right now (API Key missing).";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const systemInstruction = `
      You are "Frost," the AI logistics assistant for "The Arctic Edge," a premium ice delivery service.
      Your tone is cool, professional, slightly witty, and extremely helpful.
      We serve high-end bars, events, and restaurants.
      Highlight our triple-filtered purity, 24/7 reliability, and speed.
      Keep responses concise (under 50 words unless asked for a list).
      If asked about pricing, suggest they use the "Secure My Delivery Slot" form for a custom quote.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I'm having trouble freezing that thought. Try again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "My cooling systems are overloaded. Please try again later.";
  }
};