const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");


// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const userExist = await User.findOne({ email });
    if (userExist) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    // Generate JWT token immediately
    const payload = { id: newUser._id, email: newUser.email, role: newUser.role };
    const token = jwt.sign(payload, "secretkey", { expiresIn: "1d" });

    res.json({
      message: "Signup successful",
      token: `Bearer ${token}`,
      user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role },
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});


// LOGIN
router.post("/login", async (req,res)=>{

const {email,password} = req.body;

try{

const user = await User.findOne({email});

if(!user){
 return res.status(400).json({message:"User not found"});
}

const isMatch = await bcrypt.compare(password,user.password);

if(!isMatch){
 return res.status(400).json({message:"Invalid password"});
}

const payload = {
 id:user.id,
 email:user.email,
 role:user.role
};

const token = jwt.sign(payload,"secretkey",{expiresIn:"1d"});

res.json({
 message:"Login successful",
 token:`Bearer ${token}`
});

}catch(err){
 res.status(500).json(err);
}

});

module.exports = router;