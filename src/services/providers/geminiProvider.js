import geminiAi from "../../config/geminiConfig.js";
import { atsResultSchema } from "../../schemas/atsSchema.js";
import { buildAtsPrompt, buildComparisonData } from "../promptBuilder.js";

const geminiProvider = {
  name: "gemini",

  async analyze(params) {
    const comparisonData = buildComparisonData(params);
    const prompt = buildAtsPrompt({ ...params, comparisonData });

    const response = await geminiAi.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        temperature: 0,
        responseMimeType: "application/json",
        responseSchema: atsResultSchema,
      },
    });

    return JSON.parse(response.text);
  },
};

export default geminiProvider;
