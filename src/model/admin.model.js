const { Schema, model } = require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const adminSchema = new Schema({
    firstName: String,
    lastName: String,
    email: {
        type: String,
        unique: true
    },
    password: {
        type: String
    }
})

adminSchema.pre("save", async function(next) {
    if(!this.isModified("password")) next();
    this.password = await bcrypt.hash(this.password, 7);
})

adminSchema.methods.isAdminPasswordCorrect = async function(password) {
    return await bcrypt.compare(password, this.password)
}

adminSchema.methods.generateAdminToken = async function() {
    return jwt.sign({
        _id: this._id
    }, process.env.JWT_ADMIN_SECRET)
}

const Admin = model("Admin", adminSchema)

module.exports = Admin