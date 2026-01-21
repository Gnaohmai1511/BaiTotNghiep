import express from "express";

const app = express()

app.get("/api/health",(req,res)=> {
    res.status(200).json({message:"Success"})
})

app.listen(5001,()=> console.log(`server uia`))