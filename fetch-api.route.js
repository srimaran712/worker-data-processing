import express from "express";
import fetchProcessingQueue from "./queues/fetch-records.queue.js";

const router = express.Router();



router.get("/fetch", async (req, res) => {
  try {
    const phoneNumber = req.query.phoneNumber;
    const job = await fetchProcessingQueue.add("fetch_processing", {
      phoneNumber: phoneNumber,
    });
    res.json({ jobId: job.id });
  } catch (error) {
    console.error("Error adding job:", error);
    res.status(500).json({ error: "Failed to add job" });
  }
});

export default router;