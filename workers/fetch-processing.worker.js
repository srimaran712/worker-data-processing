import { Worker } from "bullmq";
import connection from "../config/redis.js";
import Record from "../config/record.model.js";

const worker2 = new Worker(
  "fetch_processing",
  async (job) => {
    try {
      if (job.name === "fetch_processing") {
        
        const result =
 await Record.aggregate([

   {
      $match:{
         phoneNumber
      }
   },

   {
      $group:{

         _id:"$phoneNumber",

         totalSpeed:{
            $sum:"$speed"
         },

         totalDocuments:{
            $sum:1
         }

      }
   }

]);

console.log(
   "Analytics Result:",
   result
);
      }
    } catch (error) {
      console.error("Error processing fetch:", error);
      throw error;
    }
  },
  { connection }
);

export default worker2;