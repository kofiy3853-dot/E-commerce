import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';

// Assume API_KEY is set in the environment.
const API_KEY = process.env.API_KEY;

// FIX: Conditionally initialize GoogleGenAI to prevent errors when API_KEY is missing.
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

if (!ai) {
  console.warn("Gemini API key not found. AI features will be disabled.");
}

export const generateDescription = async (
  productName: string,
  keywords: string
): Promise<string> => {
  // FIX: Check if the 'ai' instance was successfully created before using it.
  if (!ai) {
    return Promise.resolve("AI description generation is unavailable. Please provide an API key.");
  }
  
  try {
    const prompt = `Generate a compelling, concise, and friendly product description for a marketplace listing. The description should be around 50-70 words.

    Product Name: "${productName}"
    Keywords to include: "${keywords}"
    
    Do not use markdown or special formatting. Just provide the plain text description.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error generating description:", error);
    return "There was an error generating the description. Please try again.";
  }
};

export const explainProduct = async (product: Product): Promise<string> => {
  if (!ai) {
    return Promise.resolve("AI explanation is unavailable. Please provide an API key.");
  }
  
  try {
    const prompt = `Act as a friendly and helpful shopping assistant. A customer is asking about a product. Based on the following details, provide a simple and clear explanation of what this product is, who it might be good for, and any key features to note. Keep it conversational and under 100 words.

    Product Name: "${product.name}"
    Category: "${product.category}"
    Condition: "${product.condition}"
    Description: "${product.description}"
    
    Do not use markdown or special formatting. Just provide the plain text explanation.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text.trim();
  } catch (error) {
    console.error("Error explaining product:", error);
    return "There was an error explaining the product. Please try again.";
  }
};