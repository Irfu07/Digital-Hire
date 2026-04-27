const router = require("express").Router();
const Job = require("../models/Job");

// GET jobs with filters
router.get("/", async (req, res) => {
  try {
    const { category = "", type = "", company = "" } = req.query;

    const jobs = await Job.find({
      category: { $regex: category, $options: "i" },
      type: { $regex: type, $options: "i" },
      company: { $regex: company, $options: "i" },
    });

    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;