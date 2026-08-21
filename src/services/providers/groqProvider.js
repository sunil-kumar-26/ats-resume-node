import groq from "../../config/groqConfig.js";
import { getStrictAtsSchema } from "../../schemas/atsSchema.js";
import { buildAtsPrompt, buildComparisonData } from "../promptBuilder.js";

const groqProvider = {
  name: "groq",

  async analyze(params) {
    const comparisonData = buildComparisonData(params);
    const prompt = buildAtsPrompt({ ...params, comparisonData });

    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "openai/gpt-oss-20b",
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "ATSResumeAnalysis",
          strict: true,
          schema: getStrictAtsSchema(),
        },
      },
    });

    return JSON.parse(completion.choices[0].message.content);
  },
};

export default groqProvider;
