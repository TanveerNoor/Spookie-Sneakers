
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

export const getAIStylingAdvice = async (product: Product, userPreferences: string) => {
  try {
    // Correctly initialize with a named apiKey parameter and use process.env.API_KEY directly.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = `Act as a professional high-fashion sneaker stylist. 
    The user is looking at the "${product.name}" by ${product.brand}. 
    Product Description: ${product.description}. 
    User's additional style preferences: "${userPreferences}". 
    
    Provide a concise (max 100 words), exciting styling guide on how to wear these sneakers (outfit ideas, color matching, and vibes). 
    Use a cool, urban, and modern tone.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    // Directly access the .text property from the response object.
    return response.text || "I'm having a hard time finding the right words, but these kicks will definitely level up your fit!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The AI Stylist is currently out of the office, but trust your gut—these sneakers are fire!";
  }
};
