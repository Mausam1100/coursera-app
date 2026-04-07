const { z } = require('zod')
const Admin = require('../model/admin.model')
const Course = require('../model/course.model')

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

const courseSchema = z.object({
    title: z.string().min(3),
    description: z.string(),
    price: z.number()
})

const signUp = async(req, res) => {
    try {
        const result = signUpSchema.safeParse(req.body)
        if (!result.success) {
            const firstError = result.error.issues[0]
            return res.status(409).json({
                field: firstError.path[0],
                message: firstError.message
            })
        }
        const {firstName, lastName, email, password} = result.data

        const existingAdmin = await Admin.findOne({email})
        if(existingAdmin) {
            return res.status(409).json({
                message: "Admin already existed with this email."
            })
        }

        await Admin.create({
            firstName,
            lastName,
            email,
            password
        })

        res.json({
            message: "Admin registered successfully."
        })
    } catch (error) {
        console.log("Error in admin signUp controller, ", error);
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
        return res.status(409).json({
            field: firstError.path[0],
            message: firstError.message
        })
    }
    const {email, password} = result.data

    const user = await Admin.findOne({email})
    if(!user) {
        return res.status(409).json({
            message: "No admin found with this email."
        })
    }

    const verifyPassword = await user.isAdminPasswordCorrect(password)
    if(!verifyPassword) {
        return res.status({
            message: "Incorrect password."
        })
    }
    const token = await user.generateAdminToken()
    res.status(200).json({
        token,
        message: "Admin logged in successfully."
    })
   } catch (error) {
    console.log("Error in admin signIn controller, ", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
   }
}

const createCourse = async(req, res) => {
    try {
        const result = courseSchema.safeParse(req.body)
        if(!result.success) {
            const firstError = result.error.issues[1]
            return res.status(409).json({
                field: firstError.path[0],
                message: firstError.message
            })
        }
        const {title, description, price} = result.data
        const adminId = req.adminId

        const course = await Course.create({
            title,
            description,
            price,
            creatorId: adminId
        })

        res.status(200).json({
            courseId: course._id,
            message: "Course created successfully."
        })
    } catch (error) {
        console.log("Error in create course controller, ", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

const editCourse = async(req, res) => {
    try {
        const {title, description, price} = req.body
        const creatorId= req.adminId
        const {id} = req.params
        const course = await Course.findOneAndUpdate(
            { _id: id, creatorId: creatorId},
            {title, description, price},
            {new: true}
        )
        if(!course) {
            return res.status(400).json({
                message: "You are not authorized to edit this course."
            })
        }
        res.status(200).json({
            course,
            message: "Course updated successfully."
        })

    } catch (error) {
        console.log("Error in edit course controller, ", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

const deleteCourse = async(req, res) => {
    try {
        const courseId = req.params.id
        const adminId = req.adminId

        const course = await Course.findOneAndDelete({_id: courseId, creatorId: adminId})
        if(!course) {
            return res.status(400).json({
                message: "You are not authorized to delete this course."
            })
        }
        res.status(200).json({
            message: "Course deleted successfully."
        })
    } catch (error) {
        console.log("Error in delete course controller, ", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

module.exports = {signUp, signIn, createCourse, editCourse, deleteCourse}