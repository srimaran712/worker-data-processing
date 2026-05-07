import { Worker } from "bullmq";
import connection from "../config/redis.js";
import Record from "../config/record.model.js";
import DuplicateRecord from "../config/duplicate.model.js";


const worker1 = new Worker(

  "data_processing",

  async (job) => {

    try {

      if (job.name === "data_insertion") {

        console.log(
          "Processing records..."
        );

        let uniqueCount = 0;

        const uniqueRecords = [];

        const duplicateRecords = [];


        while (uniqueCount < 10000) {

          for (
            const base
            of job.data.records
          ) {

            // I creating  a new record only I iterating phone numbers others are unique data setting
            const generatedRecord = {

              phoneNumber:
                base.phoneNumber,

              timestamp:
                new Date(
                  Date.now() + uniqueCount
                ),

              speed:
                Math.floor(
                  Math.random() * 120
                )
            };


            // validate if record already exists
            const exists =
              await Record.findOne({

                phoneNumber:
                  generatedRecord.phoneNumber,

                timestamp:
                  generatedRecord.timestamp

              });


            if (exists) {

              duplicateRecords.push(
                generatedRecord
              );

            } else {

              uniqueRecords.push(
                generatedRecord
              );

              uniqueCount++;
            }


            if (uniqueCount >= 10000) {
              break;
            }
          }
        }


        // INSERT UNIQUE
        if (uniqueRecords.length > 0) {

          await Record.insertMany(

            uniqueRecords,

            {
              ordered:false
            }

          );

          console.log(
            `${uniqueRecords.length}
             unique inserted`
          );
        }


        // INSERT DUPLICATES
        if (
          duplicateRecords.length > 0
        ) {

          await DuplicateRecord.insertMany(
            duplicateRecords
          );

          console.log(
            `${duplicateRecords.length}
             duplicate inserted`
          );
        }


        console.log(
          "Job completed"
        );
      }

    } catch (error) {

      console.error(
        "Error processing data:",
        error
      );

      throw error;
    }
  },

  { connection }

);
export default worker1;
