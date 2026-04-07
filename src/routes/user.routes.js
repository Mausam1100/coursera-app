const express = require('express')
const userRouter = express.Router()
const { signUp, signIn, purchaseCourse, purchasedCourses } = require('../controller/user.controller')
const userAuth = require('../middleware/userAuth.middleware')

userRouter.post('/signup', signUp)
userRouter.post('/signin', signIn)
userRouter.post('/purchase/:id', userAuth, purchaseCourse)
userRouter.get('/purchased',userAuth, purchasedCourses)

module.exports = userRouter