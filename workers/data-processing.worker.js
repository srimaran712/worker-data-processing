import { Worker } from "bullmq";
import connection from "../config/redis.js";

const worker1 = new Worker(
  "data_processing",
  async (job) => {
    try {
      if (job.name === "data_insertion") {
         console.log("Processing data insertion:", job.data);
      }
    } catch (error) {
      console.error("Error processing data:", error);
      throw error;
    }
  },
  { connection }
);

export default worker1;
