export const atsResultSchema = {
  type: "object",
  properties: {
    overallScore: { type: "integer", minimum: 0, maximum: 100 },

    matchedSkills: {
      type: "object",
      properties: {
        count: { type: "integer" },
        total: { type: "integer" },
        skills: { type: "array", items: { type: "string" } },
      },
      required: ["count", "total", "skills"],
    },

    missingKeywords: {
      type: "object",
      properties: {
        count: { type: "integer" },
        keywords: { type: "array", items: { type: "string" } },
      },
      required: ["count", "keywords"],
    },

    coreStrengths: { type: "array", items: { type: "string" } },
    criticalGaps: { type: "array", items: { type: "string" } },

    improvements: {
      type: "object",
      properties: {
        count: { type: "integer" },
        items: {
          type: "array",
          items: {
            type: "object",
            properties: {
              text: { type: "string" },
              impact: { type: "string", enum: ["high", "medium", "low"] },
            },
            required: ["text", "impact"],
          },
        },
      },
      required: ["count", "items"],
    },

    suggestions: { type: "array", items: { type: "string" } },
    feedback: { type: "string" },
  },
  required: [
    "overallScore",
    "matchedSkills",
    "missingKeywords",
    "coreStrengths",
    "criticalGaps",
    "improvements",
    "suggestions",
    "feedback",
  ],
};

// Recursively add additionalProperties:false + full "required" — Groq's
// strict json_schema mode demands this at every nesting level, Gemini's
// schema format rejects "additionalProperties" entirely.
function toStrictSchema(node) {
  if (node.type === "object" && node.properties) {
    const properties = {};
    for (const key of Object.keys(node.properties)) {
      properties[key] = toStrictSchema(node.properties[key]);
    }
    return {
      ...node,
      properties,
      required: Object.keys(node.properties),
      additionalProperties: false,
    };
  }
  if (node.type === "array" && node.items) {
    return { ...node, items: toStrictSchema(node.items) };
  }
  return node;
}

export const getStrictAtsSchema = () => toStrictSchema(atsResultSchema);
