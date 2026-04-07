const { Schema, model, default: mongoose } = require('mongoose')

const courseSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    price: Number,
    creatorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin"
    }
})

const Course = model("Course", courseSchema)

module.exports = Course