const mongoose =  require('mongoose');
const { PassThrough } = require('node:stream');
const { Schema } = mongoose;



const schema = new Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true 
    },
    password:{
        type : String,
        required : true
    }
    ,
    messages : {
        type : String,
        required : true
    }
});



const User = mongoose.model("User",schema);
module.exports = User;