import express, { Application, Request, Response } from "express";
import { connectDB } from "./config/db";
import app from "./app";




app.listen(5000, () => {
  console.log("Server running on port 5000");
});


connectDB()