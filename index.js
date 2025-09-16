import express from 'express'
const app = express()
import AllExitCustomers from './controllers/allExitCustomers';
app.post("/api/exit-customers", (req, res) => {
  try {
    // Start the exit customers processing in the background
    AllExitCustomers().catch(error => {
      console.error("Error in AllExitCustomers:", error);
    });
    
    // Immediately return response
    res.status(200).json({
      success: true,
      message: "Exit customers processing started",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error("Error starting exit customers processing:", error);
    res.status(500).json({
      success: false,
      message: "Failed to start exit customers processing",
      error: error.message
    });
  }
});