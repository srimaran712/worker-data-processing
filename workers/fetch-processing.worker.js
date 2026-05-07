import { Worker } from "bullmq";
import connection from "../config/redis.js";

const worker2 = new Worker(
  "fetch_processing",
  async (job) => {
    try {
      if (job.name === "fetch_processing") {
        
      }
    } catch (error) {
      console.error("Error processing fetch:", error);
      throw error;
    }
  },
  { connection }
);

export default worker2;