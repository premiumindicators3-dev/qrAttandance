const router = require("express").Router();
const passport = require("passport");
const Class = require("../models/Class")
const Attendance = require("../models/Attandance");
router.get(
  "/:classId/attendance",
  passport.authenticate("jwt", { session: false }),
  async (req, res) => {
    const records = await Attendance.find({ classId: req.params.classId }).populate(
      "studentId",
      "name email"
    );
    res.json(records);
  }
)

const QRCode = require("qrcode");
const authmiddleware = require("../middleware/authmiddleware");

router.post("/create",authmiddleware, async (req, res) => {
  const { subject } = req.body;
    const teacherId = req.user._id;
  // Generate a unique QR token (e.g., classId + timestamp)
  const qrToken = `${subject}-${Date.now()}`;

  const newClass = await Class.create({ subject, teacherId, qrToken });

  // Generate QR code image
  const qrImage = await QRCode.toDataURL(qrToken);

  res.json({ class: newClass, qrImage });
});

module.exports= router;