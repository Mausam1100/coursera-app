const express = require('express')
const app = express()
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()
app.use(express.json())
app.use(cors())

const userRouter = require('../routes/user.routes')
const adminRouter = require('../routes/admin.routes')
const courseRouter = require('../routes/course.routes')

app.use('/api/v1/user', userRouter)
app.use('/api/v1/admin', adminRouter)
app.use('/api/v1/courses', courseRouter)

module.exports = app