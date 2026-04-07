const express = require('express')
const adminRouter = express.Router()
const { signUp, signIn, createCourse, editCourse, deleteCourse } = require('../controller/admin.controller')
const adminAuth = require('../middleware/adminAuth.middleware')

adminRouter.post('/signup', signUp)
adminRouter.post('/signin', signIn)
adminRouter.post('/create-course', adminAuth, createCourse)
adminRouter.put('/edit-course/:id', adminAuth, editCourse)
adminRouter.delete('/delete-course/:id', adminAuth, deleteCourse)

module.exports = adminRouter