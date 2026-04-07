const { Schema, model, default: mongoose } = require('mongoose')

const purchaseSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"
    }
})

const Purchase = model("Purchase", purchaseSchema)

module.exports = Purchase