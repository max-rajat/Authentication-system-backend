const express=require("express")
require("dotenv").config()
const app=express();
app.use(express.json());

const connectDB=require("./config/db.js")
const cookieParser = require('cookie-parser')
app.use(cookieParser())


const routing =require("./routes/user.js")
app.use("/api/v1",routing)

connectDB()

app.listen(process.env.PORT,()=>{
    console.log("server is working well")
})