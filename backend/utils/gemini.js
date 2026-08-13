import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const getGeminiResponse = async (message) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: message,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export default getGeminiResponse;
