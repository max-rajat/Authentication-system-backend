const mongoose=require("mongoose")
 require("dotenv").config()
const connectDb =()=>{
 mongoose.connect(process.env.MONGODB_URL)
.then(()=>{
    console.log("connected well to db")
})
.catch((err)=>{
    console.log("issue in connection")
})
}

module.exports=connectDb;