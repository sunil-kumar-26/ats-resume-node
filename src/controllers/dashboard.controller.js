// controllers/dashboard.controller.js
import prisma from "../config/prisma.js";

const startOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1);

const percentChange = (current, previous) => {
  if (!previous) return current > 0 ? 100 : 0;
  return Number((((current - previous) / previous) * 100).toFixed(2));
};

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();
    const currentPeriodStart = startOfMonth(now);
    const previousPeriodStart = startOfMonth(
      new Date(now.getFullYear(), now.getMonth() - 1, 1)
    );

    const [
      totalAnalyses,
      aggregates,
      currentPeriodCount,
      previousPeriodCount,
      currentPeriodAgg,
      previousPeriodAgg,
    ] = await Promise.all([
      prisma.resumeAnalysis.count({ where: { userId } }),
      prisma.resumeAnalysis.aggregate({
        where: { userId },
        _avg: { overallScore: true },
        _max: { overallScore: true },
      }),
      prisma.resumeAnalysis.count({
        where: { userId, createdAt: { gte: currentPeriodStart } },
      }),
      prisma.resumeAnalysis.count({
        where: {
          userId,
          createdAt: { gte: previousPeriodStart, lt: currentPeriodStart },
        },
      }),
      prisma.resumeAnalysis.aggregate({
        where: { userId, createdAt: { gte: currentPeriodStart } },
        _avg: { overallScore: true },
      }),
      prisma.resumeAnalysis.aggregate({
        where: {
          userId,
          createdAt: { gte: previousPeriodStart, lt: currentPeriodStart },
        },
        _avg: { overallScore: true },
      }),
    ]);

    const averageATSScore = Number((aggregates._avg.overallScore || 0).toFixed(2));
    const highestScore = aggregates._max.overallScore || 0;
    const currentAvg = currentPeriodAgg._avg.overallScore || 0;
    const previousAvg = previousPeriodAgg._avg.overallScore || 0;

    res.status(200).json({
      success: true,
      data: {
        totalAnalyses,
        totalAnalysesTrend: percentChange(currentPeriodCount, previousPeriodCount),
        averageATSScore,
        averageATSScoreTrend: percentChange(currentAvg, previousAvg),
        highestScore,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message || "Internal server error" });
  }
};