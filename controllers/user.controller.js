const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken =
require("../utils/generateToken");



const profile = async(req,res)=>{
    const user = await User.findById( req.user.id ).select("-password");
     res.status(200).json(user);
};

const getReports = async(req,res)=>{
    res.status(200).json({
        message:
        "Moderator Reports"
    });
};

const User =
require("../models/User");

const deleteUser = async(req,res)=>{
    if (
        req.user.id === req.params.id
    ){
        return res.status(400).json({ message: "Admin cannot delete self"
        });
    }
    const user = await User.findById( req.params.id);
    if (!user){
        return res.status(404).json({ message:"User not found"
        });
    }
    await user.deleteOne();
    res.status(200).json({
        message:"User deleted"
    });
};
module.exports = { profile, getReports, deleteUser };