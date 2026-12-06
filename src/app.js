import express from "express";
import responseMiddleware from "./middleware/responseMiddleware.js"
import errorMiddleware from "./middleware/errorMiddleware.js";


const app = express()

app.use(express.json())

app.use(responseMiddleware);


app.get("/",(req,res,next)=>{
    res.success(200,"Backend is running !")
})

app.get("/error",(req,res,next)=>{
    res.error(500,"Problem detected !")
})




app.use(errorMiddleware)
export default app;