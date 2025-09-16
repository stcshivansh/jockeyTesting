//used to fetch data


import axios from "axios";
import GetDates from "../Utils/getDates.js";
import FetchHierarchyData from "./fetchHierarchyData.js";

export default async function FetchExitHRMantra() {  
  return  [
          {
            EmpCode: 'PIL000917',
            EmpName: 'Ranjith Kumar N.',
            JoinDate: '26/Jul/2013',
            Email: 'kambojkalrikamboj1@gmail.com',
            Phone: '9035133290',
            Grade: 'M1(1)'
          },
          {
            EmpCode: 'PIL001775',
            EmpName: 'Ramanjineya G. K.',
            JoinDate: '05/Oct/2015',
            Email: 'Ramanjineya.Krishnappa@jockeyindia.com',
            Phone: '8197818143',
            Grade: 'S3(1)'
          }]
  try {
    let { fromDate, toDate } = GetDates();

    if (!fromDate && !toDate) {
      return null;
    }
                         
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${process.env.HR_MANTRA_URL}&APIName=Employee Exit API&FixedFilterParameters=&CombinationFilterParameters=[EED.{SeparationDate}] >= \'${fromDate}\' and [EED.{SeparationDate}] <= \'${toDate}\'&DefaultFilterParameters='`,
      headers: {},
    };

    const response = await axios.request(config);
    let raw = response.data;
    let splitIndex = raw?.indexOf(":");
    let jsonString = raw?.slice(splitIndex + 1); // Extract the array part
    let filteredData = JSON.parse(jsonString);
    let employeesEmpCodes = [];

    
    
    filteredData = filteredData.filter((empData) => {
      let exitEntryDate = new Date(empData["Last Working Date"]);
      let fifteenDaysAgo = new Date();
      fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);
      fifteenDaysAgo.setHours(0, 0, 0, 0); // Set to start of day
      
      let today = new Date();
      today.setHours(23, 59, 59, 999); // Set to end of day
      
      return exitEntryDate >= fifteenDaysAgo && exitEntryDate <= today;
    });

    for (let index = 0; index < filteredData.length; index++) {
      let empEntry = filteredData[index];
      let fetchedEmpCode = empEntry["Emp Code"];
      let employeeDetails = await FetchHierarchyData(fetchedEmpCode);
      if (employeeDetails) {
        employeesEmpCodes.push(employeeDetails);
      }

      return employeesEmpCodes;  
    }
  } catch (error) {
    console.error(error);
    return null;
  }
}