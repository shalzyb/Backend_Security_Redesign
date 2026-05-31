const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    fullName:{
        type:String,
        required:true
    },

    email:{
        type:String,
        unique:true,
        required:true
    },

    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:["user","moderator","admin"],
        default:"user"
    },

    failedLoginAttempts:{
        type:Number,
        default:0
    },

    loginAttempts:[
        {
            timestamp:{
                type:Date,
                default:Date.now
            }
        }
    ],

    lockUntil:{
        type:Date,
        default:null
    }
},
{
    timestamps:true
}
);

const activityLogSchema = new mongoose.Schema({
    action:{
        type:String,
        required:true
    },

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    ipAddress:String,

    timestamp:{
        type:Date,
        default:Date.now
    }
});


module.exports = mongoose.model("User", userSchema,  "ActivityLog",
    activityLogSchema);