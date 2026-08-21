export function buildComparisonData({
  analysisMode,
  jobDescription,
  industry,
  role,
  experience,
}) {
  if (analysisMode === "jd") {
    return `
================ JOB DESCRIPTION ================
${jobDescription}

Compare the resume directly against this job description.
`;
  }

  return `
================ CANDIDATE PROFILE ================
Industry: ${industry}
Role: ${role}
Experience: ${experience}

Analyze whether the resume is suitable for this candidate profile.
`;
}

export function buildAtsPrompt({ resumeText, analysisMode, comparisonData }) {
  return `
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
1. Do not invent any information. Only use what is explicitly present in the
   resume and the provided comparison data.
2. matchedSkills.skills = relevant skills found in both the resume and the
   comparison criteria. matchedSkills.count = length of that array.
   matchedSkills.total = total number of relevant skills/requirements you
   identified in the comparison criteria (matched + missing).
3. missingKeywords.keywords = important skills/requirements from the
   comparison criteria that are absent from the resume.
   missingKeywords.count = length of that array.
4. coreStrengths = 3-6 standout qualities of the resume (skills, tools,
   methodologies) worth highlighting — a curated subset, not the full match list.
5. criticalGaps = the most important missing items a recruiter would flag first
   (should overlap heavily with missingKeywords.keywords).
6. improvements.items = short, high-signal fixes (max ~5), each with an
   "impact" of "high", "medium", or "low". improvements.count = array length.
7. suggestions = longer-form actionable recommendations, distinct from
   improvements, written as full sentences.
8. feedback = one short sentence verdict, e.g. "Strong match for Senior
   Frontend Engineer" or "Needs work before applying to X roles."
9. overallScore is an integer 0-100.
10. Return the result strictly according to the provided JSON schema.
`;
}
