const mongoose = require("mongoose")

const User = mongoose.Schema({
    name: {
        type: String,

        require: true
    },
    email: {

        type: String,
        unique: true,
        require: true
    },
    password: { String },
    mobilenum: { Number },
    address: {
        type: String,
    },
    branch: {
        type: String,
    },

    fathername: {
        type: String,
    },
    fathermobileno: {
        type: String,
    },
    totalmarks: {
        type: String,
    }






})
module.exports = mongoose.model("User", User)