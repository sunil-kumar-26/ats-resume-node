import geminiAi from "../config/geminiConfig.js";


const atsSchema = {
  type: "object",

  properties: {
    overallScore: {
      type: "integer",
      minimum: 0,
      maximum: 100,
    },

    matchedSkills: {
      type: "array",
      items: {
        type: "string",
      },
    },

    missingSkills: {
      type: "array",
      items: {
        type: "string",
      },
    },

    strengths: {
      type: "array",
      items: {
        type: "string",
      },
    },

    weaknesses: {
      type: "array",
      items: {
        type: "string",
      },
    },

    suggestions: {
      type: "array",
      items: {
        type: "string",
      },
    },
  },

  required: [
    "overallScore",
    "matchedSkills",
    "missingSkills",
    "strengths",
    "weaknesses",
    "suggestions",
  ],

  propertyOrdering: [
    "overallScore",
    "matchedSkills",
    "missingSkills",
    "strengths",
    "weaknesses",
    "suggestions",
  ],
};

const analyzeResume = async ({
  resumeText,
  analysisMode,
  jobDescription,
  industry,
  role,
  experience,
}) => {

  let comparisonData = "";

  // PROFILE / CUSTOM MODE
  if (
    analysisMode === "profile" ||
    analysisMode === "custom"
  ) {
    comparisonData = `
================ CANDIDATE PROFILE ================

Industry: ${industry}
Role: ${role}
Experience: ${experience}

Analyze whether the resume is suitable for this candidate profile.
`;
  }

  // JOB DESCRIPTION MODE
  if (analysisMode === "jd") {
    comparisonData = `
================ JOB DESCRIPTION ================

${jobDescription}

Compare the resume directly against this job description.
`;
  }

  const prompt = `
You are an expert ATS (Applicant Tracking System) Resume Analyzer.

Your task is to analyze the candidate's resume based on the provided
${analysisMode === "jd" ? "job description" : "candidate profile"}.

================ RESUME ================

${resumeText}

${comparisonData}

================ SCORING CRITERIA ================

Technical Skills: 30%
Experience: 25%
Projects: 20%
Education: 10%
Keywords Match: 10%
Resume Quality & Formatting: 5%

================ RULES ================

1. Do not invent any information.

2. Only use information explicitly present in the resume
   and the provided comparison data.

3. Do not assume a skill, technology, project, education,
   or experience that is not mentioned.

4. matchedSkills should contain relevant skills found in
   both the resume and the provided comparison criteria.

5. missingSkills should contain important skills or requirements
   from the comparison criteria that are missing from the resume.

6. Consider the relevance of the candidate's experience.

7. Consider projects only when they are actually mentioned
   in the resume.

8. Consider education only when it is present in the resume
   or relevant to the comparison criteria.

9. Suggestions must be short, specific, and actionable.

10. overallScore must be an integer between 0 and 100.

11. Return the result according to the provided JSON schema.
`;

  const response = await geminiAi.models.generateContent({
    model: "gemini-3.5-flash-lite",

    contents: prompt,

    config: {
      temperature: 0,
      responseMimeType: "application/json",
      responseSchema: atsSchema,
    },
  });

  return JSON.parse(response.text);
};

export default analyzeResume;