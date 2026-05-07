
import cron from "node-cron";
import { generate10Records } from "../helpers/generateRecords.js";
import insertionQueue from "../queues/data-processing.queue.js";

export function startScheduler(){
    cron.schedule("*/10 * * * * *", async()=>{

   const records = generate10Records();
   console.log("Generated records:", records);

   await insertionQueue.add(
      "data_insertion", //job name 
      { records }
   );

   console.log("10 records sent to queue");
});
}