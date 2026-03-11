import exp from "express";
import { connect } from "mongoose";
import { config } from "dotenv";
import { UserApp } from "./APIs/UserApi.js";
import cors from 'cors'
//Read environment variables
config();


// Create HTTP Server
const app = exp();
//add cors
// allow the frontend origin(s) and also support any origin during development
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  // you could use origin: true to echo request origin or '*' for all in prod
}))
// Add body parser middleware
app.use(exp.json());
// Forward req to UserAPI if path starts with /user-api
app.use("/user-api", UserApp);

// Connect to DB
async function connectDB() {
  try {
    const dburl = process.env.DBURL;
    if (!dburl) throw new Error("DBURL not set in environment");
    await connect(dburl);
    console.log("Connected to DB");
    //assign port number (default 5000)
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server on port ${port}`));
  } catch (err) {
    console.log("err in DB connection :", err);
  }
}

connectDB();

// Add error handling middleware
app.use((err, req, res, next) => {

  console.log("err is ",err)
  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.errors,
    });
  }
  // Invalid ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID format",
    });
  }
  // Duplicate key
  if (err.code === 11000) {
    return res.status(409).json({
      message: "Duplicate field value",
    });
  }
  res.status(500).json({
    message: "Internal Server Error",
  });
});
