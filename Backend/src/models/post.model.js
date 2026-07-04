const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    image: String,
    caption: String,
})


const postModel = mongoose.model("post", postSchema)
// post is the collection name for storing data

module.exports = postModel;

