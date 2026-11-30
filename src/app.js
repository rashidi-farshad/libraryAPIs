import express from "express";
import cors from "cors";
const app = express();

//* cors config
app.use(cors());

//* body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//! routes

//!404 not found error

//! global error handler

export default app;
