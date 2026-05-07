import { Queue } from "bullmq";
import connection from "../config/redis.js";

const fetchProcessingQueue = new Queue("fetch_processing", { connection });

export default fetchProcessingQueue;