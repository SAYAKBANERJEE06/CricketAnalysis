import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to avoid immediate crash, but handle safely in calls
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateInsight = async (prompt: string, contextData: any): Promise<string> => {
  if (!ai) return "API Key not configured. Please set process.env.API_KEY.";
  
  try {
    const model = "gemini-3-flash-preview";
    const fullPrompt = `
      You are a Cricket Data Analyst expert. 
      Analyze the following dataset context and answer the user's question or provide an insight.
      Keep it concise, engaging, and professional.
      
      Context Data:
      ${JSON.stringify(contextData, null, 2)}
      
      User Prompt: ${prompt}
    `;

    const response = await ai.models.generateContent({
      model,
      contents: fullPrompt,
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Failed to retrieve insights from AI Analyst.";
  }
};

export const chatWithData = async (message: string): Promise<string> => {
    if (!ai) return "API Key not configured.";
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `You are a Cricket World Cup historian and statistician. Answer this: ${message}. Keep it under 100 words.`
        });
        return response.text || "No response.";
    } catch (error) {
        console.error("Chat Error", error);
        return "I encountered an error processing your cricket query.";
    }
}
