const { Schema, model } = require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const userSchema = new Schema({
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

userSchema.pre("save", async function(next) {
    if(!this.isModified("password")) next();
    this.password = await bcrypt.hash(this.password, 7);
})

userSchema.methods.isUserPasswordCorrect = async function(password) {
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.generateUserToken = async function() {
    return jwt.sign({
        _id: this._id
    }, process.env.JWT_USER_SECRET)
}

const User = model("User", userSchema)

module.exports = User