const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users'
    },
    content: {
        type: String,
    },
    date: {
        type: Date,
        default: Date.now
    },
    likes: [
        {type: mongoose.Schema.Types.ObjectId, ref: 'users'}
    ]
})

module.exports=mongoose.model('post', postSchema);