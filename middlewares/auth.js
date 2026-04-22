require("dotenv").config()
const jwt = require("jsonwebtoken")
exports.auth = (req, res, next) => {
    try {
        const token = req.cookies.token ||req.body.token || req.header("Authorization")?.replace("Bearer ", "");
      
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token is missing"

            })
        }
        //verify token
        try {
            const payload = jwt.verify(token, process.env.JWT_SECRET)
            console.log(payload)
            req.user = payload
        } catch (eror) {
            return res.status(401).json({
                success: false,
                message: "Token is Invalid"
            })
        }
        next()
    } 
    catch (error) {
        return res.status(401).json({
            success: false,
            message: "something went wrong"
        })
    }
}

exports.isStudent = (req, res, next) => {
    try {
        if (req.user.role !== "Student") {
            return res.status(401).json({
                success: false,
                message: "you are not authorized for student dashboard"
            })
        }
        next()
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "internal sever error"
        })

    }
}
exports.isAdmin = (req, res, next) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "you are not authorized for Admin dashboard"
            })
        }
        next()
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "internal sever error"
        })
    }
}