import FetchExitHRMantra from "./fetchExitHRMantra.js";
import ProcessDeleteCustomerMeta from "./deleteCustomerMeta.js";



export default async function AllExitCustomers() {
  let employeesData = await FetchExitHRMantra();
  console.log(`🚀 ||  AllExitCustomers ||  employeesData:`, employeesData);

  if (employeesData === null || employeesData.length === 0) {
    console.log("No Employee Data found.");
  } else {
    try {
      // for (let employee of employeesData) {
      //     await ProcessCustomer(employee, gradeBalances);
      // }

      let delayBetweenBatches = 6000; // 5 seconds
      let overallIterationCount = 0;

      for (let i = 0; i < employeesData.length; i++) {
        overallIterationCount++;
        console.log(`Iteration Number ${overallIterationCount}`);
        await ProcessDeleteCustomerMeta(employeesData[i]);

        if ((i + 1) % 3 === 0) {
          console.log(
            `Pausing for ${
              delayBetweenBatches / 1000
            } seconds before the next batch...`
          );
          await new Promise((resolve) =>
            setTimeout(resolve, delayBetweenBatches)
          );
        }
      }
    } catch (error) {
      console.error("Error in AllExitCustomers function:", error);
    }
  }
}