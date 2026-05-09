import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./utils/db.js";
import userRoute from "./routes/user.route.js";
import companyRoute from "./routes/company.route.js"
import jobRoute from "./routes/job.route.js"
import applicationRoute from "./routes/application.route.js"

dotenv.config();

connectDb();

const app = express();

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); 

const corsOption = {
    origin: 'http://localhost:5173',
    credentials: true 
};

app.use(cors(corsOption));

// API
app.use("/api/user", userRoute);
app.use("/api/company", companyRoute);
app.use("/api/job",jobRoute);
app.use("/api/application", applicationRoute);

const PORT = process.env.PORT || 5000; 

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});