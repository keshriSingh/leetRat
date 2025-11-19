const mongoose = require('mongoose');
const Problem = require('./problemModel');
const {Schema} = mongoose;

const userSchema = new Schema({
    firstName:{
        type:String,
        required:true,
        minLength:3,
        maxLength:20
    },
    lastName:{
        type:String,
        minLength:3,
        maxLength:20
    },
    emailId:{
        type:String,
        required:true,
        lowercase:true,
        unique:true,
        trim:true,
        immutable:true
    },
    password:{
        type:String,
        required:true,

    },
    problemSolved:{
           type:[ {
                type:Schema.Types.ObjectId,
                ref:'Problem',
                unique:true,
            }],
    },
    age:{
        type:Number,
        min:6,
        max:80
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    photoUrl:{
        type:String,
        default:"https://imgs.search.brave.com/PixY8_zgl8cU1m2y47bf0V-2jOluOmEHOR4564ScsUA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAwLzY0LzY3LzI3/LzM2MF9GXzY0Njcy/NzM2X1U1a3BkR3M5/a2VVbGw4Q1JRM3Az/WWFFdjJNNnFrVlk1/LmpwZw"
    }

},{timestamps:true})

userSchema.post('findOneAndDelete',async function(userInfo){
    if(userInfo){
        await mongoose.model('Submission').deleteMany({userId:userInfo._id});
    }
});

const User = mongoose.model('User',userSchema);
module.exports = User;