const express = require("express")
const router = express.Router()
const User = require("../models/User")

const { signup, login } = require("../controllers/Auth")

//middlewares
const { auth, isStudent, isAdmin } = require("../middlewares/auth")


router.post("/signup", signup)
router.post("/login", login)
//protected route
router.get("/test", auth, (req, res) => {
    res.json({
        success: true,
        message: "test is good"

    }
    )
})
router.get("/student", auth, isStudent, (req, res) => {
    res.json({
        success: true,
        message: "welcome to student dashboard"
    })

})
router.get("/admin", auth, isAdmin, (req, res) => {
    res.json({
        success: true,
        message: "welcome to Admin dashboard"
    })

})
router.get("/data",auth, async(req, res) => {
    try {
         const id = req.user.id
         console.log("id", id)
          const user= await User.findById(id)
        res.json({
        success: true,
        user:user,
        message: "welcome to id or data dashboard"
    })

    } catch(error) {
        res.status(500).json({
            success:false,
            error:error.message,
            message:"oo not working"
        })


    }


   

})
module.exports = router