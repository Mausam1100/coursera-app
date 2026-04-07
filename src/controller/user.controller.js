const { z } = require('zod')
const User = require('../model/user.model')
const Purchase = require('../model/purchase.mode')
const Course = require("../model/course.model")

const signUpSchema = z.object({
    firstName: z.string().min(3),
    lastName: z.string().min(3),
    email: z.email().min(3),
    password: z.string().min(5)
})

const signInSchema = z.object({
    email: z.email(),
    password: z.string() 
})

const signUp = async(req, res) => {
    try {
        const result = signUpSchema.safeParse(req.body)
        if(!result.success) {
            const firstError = result.error.issues[0];
            return res.status(400).json({
                field: firstError.path[0],
                message: firstError.message
            });
        }
    
        const {firstName, lastName, email, password} = result.data
        const existingUser = await User.findOne({email})
        if(existingUser) {
            return res.json(409).json({
                message: "User already existed with this email."
            })
        }

        await User.create({
            firstName,
            lastName,
            email,
            password
        })
    
        res.json({
            message: "User registered successfully."
        })
    } catch (error) {
        console.log("Error in user signUp controller, ", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}


const signIn = async(req, res) => {
    try { 
        const result = signInSchema.safeParse(req.body)
        if(!result.success) {
            const firstError = result.error.issues[0]
            return res.status(400).json({
                field: firstError.path[0],
                message: firstError.message
            })
        }
        const {email, password} = result.data

        const user = await User.findOne({email})
        if(!user){
            return res.status(409).json({
                message: "No user found with this email."
            })
        }

        const verifyPassword = await user.isUserPasswordCorrect(password)
        if(!verifyPassword) {
            return res.status({
                message: "Incorrect password."
            })
        }
        const token = await user.generateUserToken()
        res.status(200).json({
            token,
            message: "User logged in successfully."
        })
    } catch (error) {
        console.log("Error in user signIn controller, ", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

const purchaseCourse = async(req, res) => {
    try {
        const userId = req.userId;
        const courseId = req.params.id

        await Purchase.create({
            userId,
            courseId
        })
        const course = await Course.findById(courseId)

        res.status(200).json({
            message: "Course bought successfully.",
            course
        })
    } catch (error) {
        console.log("Error in user purchase course controller, ", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

const purchasedCourses = async(req, res) => {
    try {
        const userId = req.userId

        const courses = await Purchase.find({ userId })
        const boughtCourses = await Course.find({
            _id: { $in: courses.map( x => x.courseId ) }
        })
        res.status(200).json({
            courses,
            boughtCourses
        })
    } catch (error) {
        console.log("Error in user purchased courses controller, ", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}
 
module.exports = {signUp, signIn, purchaseCourse, purchasedCourses}