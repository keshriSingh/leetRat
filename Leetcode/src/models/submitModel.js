const mongoose = require('mongoose');
const {Schema} = mongoose;

const submissionSchema = new Schema({
    userId:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    problemId:{
        type:Schema.Types.ObjectId,
        ref:"Problem",
        required:true
    },
    code:{
        type:String,
        required:true
    },
    language:{
        type:String,
        enum:["java","javascript","c++"],
        required:true
    },
    status:{
        type:String,
        enum:["pending","accepted","wrong","error"],
        default:"pending",

    },
    runTime:{
        type:Number,
        default:0
    },
    memory:{
        type:Number,
        default:0
    },
    errorMessage:{
        type:String,
        default:''
    },
    testCasePassed:{
        type:Number,
        default:0
    },
    testCaseTotal:{
        type:Number,
        default:0
    }

},{timestamps:true})

submissionSchema.index({userId:1,problemId:1});

const Submit = mongoose.model('Submission',submissionSchema);

module.exports = Submit;