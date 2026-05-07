import express from "express"
const app = express()
const port = 3000

app.get("/", (req,res)=>{
    res.status(200).json({Message:"Hello"})
})

app.get("/api/data",(req,res)=>{
    const data = { 
        id:1,
        name:"Riki",
        description:"Manager"
    }
    res.status(200).json(data)
})


app.listen(port,()=>{
    console.log("server is running on port 3000")
})