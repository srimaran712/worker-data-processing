export function generate10Records(){

   const records = [];

   for(let i=0;i<10;i++){

      const currentTime = new Date();

      records.push({
         phoneNumber:`98765432${i}`,

         date: currentTime
                  .toISOString()
                  .split("T")[0],

         time: currentTime
                  .toTimeString()
                  .split(" ")[0],

         speed: Math.floor(Math.random() * 120)
      });
   }

   return records;
}