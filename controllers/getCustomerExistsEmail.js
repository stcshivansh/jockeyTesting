import axios from "axios";
import getATFromSQL from "../../../getATFromSQL.js";

export default async function GetCustomerExistsEmail(email) {
    try {
        let data = JSON.stringify({
            query: `query CheckCustomerExistence {
            customers(first:1, query: "email:${email}") {
              edges {
                node {
                  id
                  customerBalance: metafield(key: "customer_balance", namespace: "jockey_balance") {
                      id
                  }
                  gradeOldBalance: metafield(key: "grade_old_balance", namespace: "jockey_initial_old_balance") {
                        id
                    }
                  empCode: metafield(key: "emp_code", namespace: "jockey_emp_code") {
                      id
                  }
                  grade: metafield(key: "grade", namespace: "jockey_grade") {
                      id
                  }
                  status: metafield(key: "status", namespace: "jockey_status") {
                      id
                  }
                  joiningDate: metafield(key: "joining_date", namespace: "jockey_join_date") {
                      id
                  }
                }
              }
            }
          }`,
            variables: {}
        });
        let storeData = await getATFromSQL();
        let storeAT;
        storeData.map((x) => {
          if (x.shop === process.env.SHOP) {
            storeAT = x.accessToken;
          }
        });

        let config = {
            method: 'post',
            url: `https://${process.env.SHOP}/admin/api/2023-07/graphql.json`,
            headers: {
                'Content-Type': 'application/json',
                'X-Shopify-Access-Token': `${storeAT}`
            },
            data: data
        };

        let response = await axios.request(config);

        let customersEdges = response.data.data.customers.edges;
        if (customersEdges.length === 0) {
            return { found: false };
        } else {
            let customerID = response.data.data.customers.edges[0].node.id;
            let customerBalanceID = response.data.data.customers.edges[0].node.customerBalance?.id;
            let empCodeID = response.data.data.customers.edges[0].node.empCode?.id;
            let gradeID = response.data.data.customers.edges[0].node.grade?.id;
            let gradeOldBalanceID = response.data.data.customers.edges[0].node.gradeOldBalance?.id;
            let statusID = response.data.data.customers.edges[0].node.status?.id;
            let joiningDateID = response.data.data.customers.edges[0].node.joiningDate?.id;
            return {
                found: true,
                customerID,
                customerBalanceID,
                empCodeID,
                gradeID,
                gradeOldBalanceID,
                statusID,
                joiningDateID
            };
        }
    } catch (error) {
        console.log(error);
        return { found: false, error };
    }

}