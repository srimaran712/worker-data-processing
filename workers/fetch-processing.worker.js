import { Worker } from "bullmq";
import connection from "../config/redis.js";
import Record from "../config/record.model.js";

const worker2 = new Worker(
  "fetch_processing",
  async (job) => {
    try {
      if (job.name === "fetch_processing") {
        const { phoneNumber } = job.data;
        console.log("phoneNumber", phoneNumber);

        const matchStage= phoneNumber?{phoneNumber: phoneNumber}:{};

        const result = await Record.aggregate([

   {
      $match:matchStage
   },

//    {
//       $group:{

//          _id:"$phoneNumber",

//          totalSpeed:{
//             $sum:"$speed"
//          },

//          totalDocuments:{
//             $sum:1
//          }

//       }
//    }
// {
//     $project:{
//         _id:0,
//         phoneNumber:"$phoneNumber",
//         speed:1,
//         timestamp:1,
//         totalSpeed:1,
//         totalDocuments:1
//     }
// }
{
    $facet:{
        records: [

        {
          $project: {

            _id: 0,

            phoneNumber: 1,

            speed: 1,

            timestamp: 1
          }
        }
      ],


      // SUMMARY
      summary: [

        {
          $group: {

            _id: null,

            totalSpeed: {
              $sum: "$speed"
            },
          }
        }
      ]
    }
}

]);

console.log(
   " Result:",
   JSON.stringify(result, null, 2)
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