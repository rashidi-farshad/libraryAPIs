import express from "express";
import cors from "cors";
import notFoundError from "./middlewares/notFoundError.js";
import errorHandler from "./middlewares/errorHandler.js";
import authRouter from "./routes/auth.route.js";
const app = express();

//* cors config
app.use(cors());

//* body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//! routes
app.use("/api/auth", authRouter);

//*404 not found error
app.use(notFoundError);

//* global error handler
app.use(errorHandler);

export default app;
