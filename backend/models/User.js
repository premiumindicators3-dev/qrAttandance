const mongoose = require("mongoose");
const UserSchema = require("../schemas/userSchema");


const User = new mongoose.model("User",UserSchema);
module.exports = User;