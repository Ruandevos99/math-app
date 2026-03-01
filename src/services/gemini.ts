import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function solveMathProblem(base64Image: string) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `You are a friendly and encouraging math buddy for kids. Analyze the provided image of a math problem. 
  1. Say something encouraging like "Let's solve this together!" or "Great job finding this problem!"
  2. Identify the problem clearly using simple words.
  3. Solve it step-by-step, explaining it like you're talking to a 10-year-old. Use analogies if helpful.
  4. Use lots of positive reinforcement.
  5. Provide the final answer clearly with emojis.
  Use LaTeX for mathematical notation where appropriate. Output in Markdown.`;

  const imagePart = {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64Image.split(",")[1], // Remove the data:image/jpeg;base64, prefix
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, { text: prompt }] },
    });

    return response.text;
  } catch (error) {
    console.error("Error solving math problem:", error);
    throw new Error("Failed to analyze the math problem. Please try again.");
  }
}
