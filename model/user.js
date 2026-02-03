const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: String,
    username: String,
    password: String,
    dob: Date,
    posts: [
        {type: mongoose.Schema.Types.ObjectId, ref: "post"}
    ]
})

module.exports=mongoose.model('users', userSchema);