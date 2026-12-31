import mongoose from "mongoose";
import {DB_NAME} from "./constants.js"
import connectDB from "./db/index.js";
import dotenv from "dotenv";
import { app } from "./app.js";

dotenv.config({
    path: './.env'
})

connectDB()
.then(() => {
    app.on("error",  (error)=>{
        console.log("err: ", error);
        throw error
    })
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running at port: ${process.env.PORT}`)
    })
})
.catch((err) => {
    console.log ("MONGO db connection faled !!! ", err)
})




















/*
1st First Approach 
import express from "express";
const app = express();
;(async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error", (error)=> {
            console.log("error: ", error);
            throw error;
        })
        app.listen(process.env.PORT, ()=> {
            console.log(`App in listening on port ${processe.env.PORT}`);
        })
    }catch (error){
        console.error("ERROR: ", error)
        throw err
    }
}) */