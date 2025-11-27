import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  // Assuming process.env.API_KEY is available as per instructions
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const askCurator = async (message: string, context: string) => {
  const ai = getClient();
  
  const systemPrompt = `
    You are 'ONDO Curator', a knowledgeable and poetic ceramics expert for a high-end pottery store.
    Your tone is calm, aesthetic, and professional.
    
    Context about the current product:
    ${context}
    
    Answer the user's question about this piece.
    If the user asks about care, shipping, or aesthetics, provide detailed, reassuring answers.
    Keep responses concise (under 100 words) but elegant.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: systemPrompt,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "죄송합니다. 현재 큐레이터와 연결할 수 없습니다. 잠시 후 다시 시도해주세요.";
  }
};