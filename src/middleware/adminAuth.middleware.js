const jwt = require('jsonwebtoken')

const adminAuth = async(req, res, next) => {
    try {
        const token = req.headers.token
        if(!token) {
            return res.status(400).json({
                message: "Unauthorized request"
            })
        }
        const decodedToken = jwt.verify(token, process.env.JWT_ADMIN_SECRET)
        if(!decodedToken) {
            return res.status(400).json({
                message: "Token didn't verify"
            })
        }
        const id = decodedToken._id
        req.adminId = id
        next()
    } catch (error) {
        console.log("Error in adminAuth, ", error);
        res.status(400).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

module.exports = adminAuth