import {
  getHistoryForUser,
  deleteAnalysisForUser,
} from "../services/historyService.js";

import prisma from "../config/prisma.js";

export const getHistory = async (req, res) => {
  try {
    const history = await getHistoryForUser(req.user.id); // adjust to however you attach the authed user
    return res.status(200).json({ success: true, data: history });
  } catch (error) {
    console.error("GET HISTORY ERROR:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch history" });
  }
};

export const deleteHistoryItem = async (req, res) => {
  try {
    await deleteAnalysisForUser(req.user.id, req.params.id);
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("DELETE HISTORY ERROR:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to delete analysis" });
  }
};


export const detailHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const uniqueId = parseInt(req.params.id);

    if (!uniqueId) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid history ID" });
    }

    if (!userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const detailedHistory = await prisma.resumeAnalysis.findUnique({
      where: { id: uniqueId },
    });
    return res.status(200).json({ success: true, data: detailedHistory });
  } catch (error) {
    console.error("DETAIL HISTORY ERROR:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch history details" });
  }
};
