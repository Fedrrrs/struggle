import { GoogleGenAI, Type } from "@google/genai";
import { CalculationResult, RecommendationResponse } from "../types";

// Initialize Gemini Client
// Note: process.env.API_KEY is injected by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (result: CalculationResult): Promise<RecommendationResponse> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    Ты — финансовый консультант в приложении "Индекс Жопы". 
    Твоя задача — проанализировать ситуацию пользователя и дать 3 совета, чтобы выбраться из текущей финансовой ямы (или улучшить ситуацию).

    Ситуация пользователя:
    - Чистый ежемесячный доход: ${result.netIncome} ₽
    - Общие обязательные расходы: ${result.totalExpenses} ₽
    - Индекс (доля расходов): ${result.indexScore.toFixed(1)}% (Уровень: "${result.level}")
    - Структура расходов: ${JSON.stringify(result.breakdown)}

    Тон: Поддерживающий, но честный и с легкой иронией, соответствующей названию приложения. Не будь занудой, но давай реально полезные советы.
    Дай 3 конкретных, применимых шага. Смотри на категории расходов.

    Ответ строго на русском языке.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Короткий, слегка ироничный или ободряющий заголовок" },
            advice: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Список из 3 конкретных советов."
            }
          },
          required: ["title", "advice"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as RecommendationResponse;

  } catch (error) {
    console.error("Error fetching advice:", error);
    return {
      title: "План спасения",
      advice: [
        "Начните записывать все траты, даже мелочи.",
        "Проверьте, не переплачиваете ли вы за подписки, которыми не пользуетесь.",
        "Попробуйте правило 50/30/20 в следующем месяце."
      ]
    };
  }
};