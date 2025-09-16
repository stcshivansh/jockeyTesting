import axios from "axios";
import getATFromSQL from "../../../getATFromSQL.js";

export default async function DeleteCustomerEmployeeTag(customerID) {
  if (!customerID || customerID == "") {
    console.log("Customer ID is empty");
    return false;
  }
  const jockeyTag = "jockey-employee";

  let data = JSON.stringify({
    query: `mutation RemoveTag(
        $customerId: ID!, 
        $tags: [String!]!,
      ) {
        tagsRemove(
            id: $customerId, 
            tags: $tags
        ) {
          userErrors {
            field
            message
          }
          node {
            ... on Customer {
              id
            }
          }
        }
      }`,
    variables: {
      customerId: `${customerID}`,
      tags: `${jockeyTag}`,
    },
  });

  let storeData = await getATFromSQL();
  let storeAT;
  storeData.map((x) => {
    if (x.shop === process.env.SHOP) {
      storeAT = x.accessToken;
    }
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

  return await axios
    .request(config)
    .then((response) => {
      let customerUserErrors = response.data.data.tagsRemove.userErrors;
      if (customerUserErrors.length !== 0) {
        console.log("Tags Remove Errors : ", customerUserErrors);
        // Check if error is because tag doesn't exist (already deleted)
        const isTagNotExists = customerUserErrors.some(error => 
          error.message && error.message.toLowerCase().includes('not found')
        );
        if (isTagNotExists) {
          console.log(`Customer ID ${customerID} - Tag 'jockey-employee' was already removed or doesn't exist`);
          return true; // Treat as success since tag is already gone
        }
        return false;
      } else {
        console.log(`Customer ID ${customerID} Tag Removed successfully`);
        return true;
      }
    })
    .catch((error) => {
      console.log("Error while Removing Tag:", error.message);
      return false;
    });
}