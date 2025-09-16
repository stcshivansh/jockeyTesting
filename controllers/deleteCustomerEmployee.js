import axios from "axios";
import getATFromSQL from "../../../getATFromSQL.js";

export default async function DeleteCustomerEmployeeMetafields(
  customerID,
  customerBalanceID,
  empCodeID,
  gradeID,
  gradeOldBalanceID,
  statusID,
  joiningDateID
) {
  console.log(`🚀 || deleteCustomerEmployeeMetafields.js:13 || customerID:`, customerID);
  if (!customerID || customerID == "") {
    console.log("Customer ID is empty");
    return;
  }

  let storeData = await getATFromSQL();
  let storeAT;
  storeData.map((x) => {
    if (x.shop === process.env.SHOP) {
      storeAT = x.accessToken;
    }
  });
  if (customerBalanceID) {
    await deleteMetafield(customerBalanceID, storeAT);
  }
  // if (empCodeID) {
  //   await deleteMetafield(empCodeID, storeAT);
  // }
  if (gradeID) {
    await deleteMetafield(gradeID, storeAT);
  }
  if (gradeOldBalanceID) {
    await deleteMetafield(gradeOldBalanceID, storeAT);
  }
  // if (statusID) {
  //   await deleteMetafield(statusID, storeAT);
  // }
  // if (joiningDateID) {
  //   await deleteMetafield(joiningDateID, storeAT);
  // }

  if (
    !customerBalanceID &&
    !empCodeID &&
    !gradeID &&
    !gradeOldBalanceID &&
    !statusID &&
    !joiningDateID
  ) {
    console.log("All metafields already removed. No Meta ID found to delete.");
  } else {
    console.log(`Metafields removed for Customer ID: ${customerID}`);
  }
}

async function deleteMetafield(metafieldID, storeAT) {   
  if (!metafieldID) {
    console.log("Metafield ID doesn't exists");
    return;
  }
  let data = JSON.stringify({
    query: `mutation metafieldDelete($metafieldID: ID!) {
      metafieldDelete(
        input: {
          id: $metafieldID
        }
      ) {
        userErrors {    
          field
          message
        }
      }
    }`,
    variables: {
      metafieldID: `${metafieldID}`,
    },
  });

  let config = {
    method: "post",
    url: `https://${process.env.SHOP}/admin/api/2023-07/graphql.json`,
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Access-Token": `${storeAT}`,
    },
    data: data,
  };

  try {
    let response = await axios.request(config);
    let customerUserErrors = response.data.data.metafieldDelete.userErrors;
    if (customerUserErrors.length !== 0) {
      console.log("Metafield Delete Errors : ", customerUserErrors);
      
      // Check if error is because metafield doesn't exist (already deleted)
      const isMetafieldNotExists = customerUserErrors.some(error => 
        error.message && (
          error.message.toLowerCase().includes('not found') ||
          error.message.toLowerCase().includes('does not exist') ||
          error.message.toLowerCase().includes('already deleted')
        )
      );
      
      if (isMetafieldNotExists) {
        console.log(`Metafield ID ${metafieldID} was already deleted or doesn't exist`);
      } else {
        console.log(`Failed to delete metafield ID ${metafieldID}:`, customerUserErrors);
      }
    } else {
      console.log(`Metafield ID ${metafieldID} deleted successfully`);
    }
  } catch (error) {
    console.log(`Error deleting metafield ID ${metafieldID}:`, error.message);
  }
}