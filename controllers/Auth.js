const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
const User = require("../models/User");
require("dotenv").config()

//signup route handler
exports.signup = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        //check is user alredy exist
        const existinguser = await User.findOne({ email });
        
        if (existinguser) {
            return res.status(400).json({
                success: false,
                message: "User alredy exist",
            })
        }
        //secure password
        try {
           let hashedpassword = await bcrypt.hash(password, 10)
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: "problem in password hashing"
            })
        }
        //user creation
        const user = await User.create({
            name, email, role, password: hashedpassword
        })
        return res.status(200).json({
            success: true,
            message: "user creation successful"
        })
    }
    catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: "user can't be registred ,please try again",
        });
    }
}
exports.login = async (req, res) => {
    try {
        //data fetch
        const { email, password } = req.body
        // validation on email and password
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "please fill the details carefully"
            })
        }
        //check for registered user
        let user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "user is not registered"
            })
        }
        const payload = {
            email: user.email,
            id: user._id,
            role: user.role
        };
        // verify password and genrate jwt token
        if (await bcrypt.compare(password, user.password)) {
            const token = jwt.sign(payload,
                process.env.JWT_SECRET
            )
            user = user.toObject()

            user.token = token;
            console.log(user)
            user.password = undefined;
            console.log(user)
            const options = {
                expiresIn: new Date(Date.now() + 5 * 24 * 60 *60 *1000),
                httpOnly: true,
            }
            res.cookie("token", token, options).status(200).json({
                success: true,
                token,
                user,
                message: "loggin successfull"
            })
        } else {
            return res.status(403).json({
                success: false,
                message: "password missmatched"
            })
        }
    }
    catch (error) {
        console.log(error),
            res.status(500).json({
                success: false,
                message: "system failure"
            })
        }
}