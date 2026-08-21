import prisma from "../config/prisma.js"; // adjust to your prisma client import

export const saveAnalysis = async ({ userId, resumeName, role, analysisMode, resumeUrl, analysis }) => {
  return prisma.resumeAnalysis.create({
    data: {
      userId,
      resumeName,
      role,
      analysisMode,
      overallScore: analysis.overallScore,
      matchedCount: analysis.matchedSkills.count,
      matchedTotal: analysis.matchedSkills.total,
      missingCount: analysis.missingKeywords.count,
      resumeUrl,
      analysisJson: analysis,
    },
  });
};

export const getHistoryForUser = async (userId) => {
  const records = await prisma.resumeAnalysis.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return records.map((r) => ({
    id: r.id,
    resumeName: r.resumeName,
    role: r.role,
    analysisMode: r.analysisMode,
    overallScore: r.overallScore,
    matchedSkills: { count: r.matchedCount, total: r.matchedTotal },
    resumeUrl: r.resumeUrl,
    createdAt: r.createdAt,
  }));
};

export const deleteAnalysisForUser = async (userId, id) => {
  return prisma.resumeAnalysis.deleteMany({ where: { id, userId } });
};