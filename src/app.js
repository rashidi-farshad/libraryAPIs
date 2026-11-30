import express from "express";
import cors from "cors";
import notFoundError from "./middlewares/notFoundError.js";
import errorHandler from "./middlewares/errorHandler.js";
const app = express();

//* cors config
app.use(cors());

//* body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//! routes

//*404 not found error
app.use(notFoundError);

//! global error handler
app.use(errorHandler);

export default app;
