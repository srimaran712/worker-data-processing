

import { Queue } from "bullmq";
import connection from "../config/redis.js";

const insertionQueue = new Queue("data_processing", { connection });

export default insertionQueue;