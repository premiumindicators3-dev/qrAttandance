const express = require("express");
const mongoose = require("mongoose");
const authmiddleware = require("./middleware/authmiddleware");
const app = express();
const port = 4000;


const Attendance = require("./models/Attandance");
const Class = require("./models/Class");

const cors = require("cors");
const passport = require("passport");


app.use(express.json());
app.use(cors());


require("./config/passport")(passport);
app.use(passport.initialize());


const connectToDb = async()=>{
    await mongoose.connect("mongodb://localhost:27017/attendance");
    console.log("Database Connected");
}

connectToDb();


app.use("/api/auth",require("./routes/auth"));
app.use("/api/class",require("./routes/classRotes"));

app.post(
  "/api/attendance/mark",passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const { qrToken } = req.body;

      if (!qrToken) {
        return res.status(400).json({ message: "QR token is required" });
      }

      // Find class using QR token
      const classObj = await Class.findOne({ qrToken });

      if (!classObj) {
        return res.status(400).json({ message: "Invalid QR Code" });
      }

      // Check duplicate attendance
      const alreadyMarked = await Attendance.findOne({
        studentId: req.user._id,
        classId: classObj._id,
      });

      if (alreadyMarked) {
        return res.status(400).json({
          message: "Attendance already marked for this class",
        });
      }

      // Create attendance
      const attendance = await Attendance.create({
        studentId: req.user._id,
        classId: classObj._id,
        timestamp: new Date(),
      });

      return res.status(200).json({
        message: "Attendance marked successfully",
        attendance,
      });
    } catch (error) {
      console.error("Attendance Error:", error);
      return res.status(500).json({
        message: "Server error",
      });
    }
  }
);




app.get(
  "api/class/:qrToken/attendance",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const { qrToken } = req.params;
      const classObj = await Class.findOne({ qrToken });
      if (!classObj) return res.status(404).json({ message: "Class not found" });

      const attendance = await Attendance.find({ classId: classObj._id }).populate(
        "studentId",
        "name email"
      );

      res.json(attendance);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// Get all past classes for the logged-in teacher with attendance counts
app.get(
  "api/class/mypast",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    try {
      const classes = await Class.find({ teacherId: req.user._id }).sort({ createdAt: -1 });

      
      // For each class, count attendance
      const classesWithCount = await Promise.all(
        classes.map(async (cls) => {
          const count = await Attendance.countDocuments({ classId: cls._id });
          return {
            _id: cls._id,
            subject: cls.subject,
            qrToken: cls.qrToken,
            createdAt: cls.createdAt,
            attendanceCount: count,
          };
        })
      );

      res.json(classesWithCount);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);


app.listen(port,()=>{
    console.log("Server Started");
})