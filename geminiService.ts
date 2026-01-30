
import { GoogleGenAI, Type } from "@google/genai";
import { AIInsight, DateIdea } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const geminiService = {
  async analyzeCheckIn(modelAcronym: string, notes: Record<number, string>): Promise<AIInsight> {
    const prompt = `Analyze this couple's relationship check-in based on the ${modelAcronym} framework.
    Notes provided: ${JSON.stringify(notes)}
    Provide a warm, supportive analysis including current mood, words of encouragement, and one specific area to focus on for growth this week.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mood: { type: Type.STRING, description: "The overall emotional tone of the check-in." },
            encouragement: { type: Type.STRING, description: "Warm words to uplift the couple." },
            suggestedFocus: { type: Type.STRING, description: "A gentle suggestion for what to focus on next." }
          },
          required: ["mood", "encouragement", "suggestedFocus"]
        }
      }
    });

    return JSON.parse(response.text || '{}') as AIInsight;
  },

  async suggestDateIdeas(timeframe: string): Promise<DateIdea[]> {
    const prompt = `Suggest 3 unique and creative date ideas for a couple based on a ${timeframe} timeframe.
    Make them intentional, focusing on connection and fun.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              whyItWorks: { type: Type.STRING, description: "Explain why this helps connection." }
            },
            required: ["title", "description", "whyItWorks"]
          }
        }
      }
    });

    return JSON.parse(response.text || '[]') as DateIdea[];
  },

  async getCoachAdvice(question: string): Promise<string> {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are a warm, wise, and empathetic relationship coach. A user is asking: "${question}". 
      Provide a concise (max 200 words), supportive, and actionable response that promotes healthy communication and intimacy.`,
      config: {
        thinkingConfig: { thinkingBudget: 1000 }
      }
    });

    return response.text || "I'm here to help, but I'm having trouble thinking right now. Could you ask again?";
  }
};
