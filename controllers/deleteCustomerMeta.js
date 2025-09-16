import GetCustomerExistsEmail from "./getCustomerExistsEmail.js";
import GetCustomerExistsPhone from "./getCustomerExistsPhone.js";
import DeleteCustomerEmployeeMetafields from "./deleteCustomerEmployee.js";
import DeleteCustomerEmployeeTag from "./deleteEmployeeTag.js";

export default async function ProcessDeleteCustomerMeta(employee) {
  try {
    if (employee.Email || employee.Phone) {
    if (employee.Phone) {
      let isCustomerExistsPhone = await GetCustomerExistsPhone(employee.Phone);
      if (isCustomerExistsPhone.found) {
        let updateTagsResult = await DeleteCustomerEmployeeTag(
          isCustomerExistsPhone.customerID
        );
        console.log("Customer1 : ",isCustomerExistsPhone)
        console.log("Tag deletion result:", updateTagsResult ? "Success" : "Failed or already deleted");
        
        // Proceed with metafield deletion regardless of tag deletion result
        await DeleteCustomerEmployeeMetafields(
          isCustomerExistsPhone.customerID,
          isCustomerExistsPhone.customerBalanceID,
          isCustomerExistsPhone.empCodeID,
          isCustomerExistsPhone.gradeID,
          isCustomerExistsPhone.gradeOldBalanceID,
          isCustomerExistsPhone.statusID,
          isCustomerExistsPhone.joiningDateID
        );
      } else {
        if (employee.Email) {
          let isCustomerExistsEmail = await GetCustomerExistsEmail(
            employee.Email
          );
          if (isCustomerExistsEmail.found) {
            let updateTagsResult = await DeleteCustomerEmployeeTag(
              isCustomerExistsEmail.customerID
            );
            console.log("Customer2 : ",isCustomerExistsEmail)
            console.log("Tag deletion result:", updateTagsResult ? "Success" : "Failed or already deleted");
            
            // Proceed with metafield deletion regardless of tag deletion result
            await DeleteCustomerEmployeeMetafields(
              isCustomerExistsEmail.customerID,
              isCustomerExistsEmail.customerBalanceID,
              isCustomerExistsEmail.empCodeID,
              isCustomerExistsEmail.gradeID,
              isCustomerExistsEmail.gradeOldBalanceID,
              isCustomerExistsEmail.statusID,
              isCustomerExistsEmail.joiningDateID
            );
          }
        }
      }
    } else {
      if (employee.Email) {
        let isCustomerExistsEmail = await GetCustomerExistsEmail(
          employee.Email
        );
        if (isCustomerExistsEmail.found) {
          let updateTagsResult = await DeleteCustomerEmployeeTag(
            isCustomerExistsEmail.customerID
          );
          console.log("Customer3 : ",isCustomerExistsEmail)
          console.log("Tag deletion result:", updateTagsResult ? "Success" : "Failed or already deleted");
          
          // Proceed with metafield deletion regardless of tag deletion result
          await DeleteCustomerEmployeeMetafields(
            isCustomerExistsEmail.customerID,
            isCustomerExistsEmail.customerBalanceID,
            isCustomerExistsEmail.empCodeID,
            isCustomerExistsEmail.gradeID,
            isCustomerExistsEmail.gradeOldBalanceID,
            isCustomerExistsEmail.statusID,
            isCustomerExistsEmail.joiningDateID
          );
        }
      }
    }
  }
 } 
 catch (error) {
    console.error(`Error processing employee ${employee.Email || employee.Phone}:`, error);
  }
}