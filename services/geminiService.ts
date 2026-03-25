
import { GoogleGenAI } from "@google/genai";
import { MarketingToolType } from "../types.ts";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMarketingContent = async (
  toolType: MarketingToolType,
  businessName: string,
  businessDescription: string
): Promise<string> => {
  const modelId = 'gemini-3-flash-preview';
  let prompt = "";
  switch (toolType) {
    case MarketingToolType.STRATEGY:
      prompt = `Create a marketing strategy for "${businessName}" which does: "${businessDescription}". Format with Markdown.`;
      break;
    case MarketingToolType.AD_COPY:
      prompt = `Write 3 social media ad headlines for "${businessName}" (${businessDescription}). Format with Markdown.`;
      break;
    case MarketingToolType.SEO_KEYWORDS:
      prompt = `List 10 high-value SEO keywords for "${businessName}". Format with Markdown.`;
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });
    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI Error. Check key.";
  }
};
