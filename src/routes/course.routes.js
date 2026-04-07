const express = require('express')
const courseRouter = express.Router()
const { viewCourses } = require('../controller/course.controller')

courseRouter.get('/', viewCourses)

module.exports = courseRouter