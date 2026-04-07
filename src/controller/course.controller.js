const Course = require('../model/course.model')

const viewCourses = async(req, res) => {
    try {
        const courses = await Course.find({})
        res.status(200).json({
            courses
        })
    } catch (error) {
        console.log("Error in user view course controller, ", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

module.exports = {viewCourses}