const router = require("express").Router();
const upload = require("../middleware/upload");
const pdfParse = require("pdf-parse");
const fs = require("fs");

const Job = require("../models/Job");
const extractSkills = require("../utils/extractSkills");
const aiMatcher = require("../utils/aiMatcher");

router.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const buffer = fs.readFileSync(req.file.path);
    const data = await pdfParse(buffer);

    const skills = extractSkills(data.text);

    const jobs = await Job.find();
    const recommended = aiMatcher(data.text, jobs);

    res.json({
      resumeText: data.text,
      skills,
      recommendations: recommended.slice(0, 5),
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error processing resume" });
  }
});

module.exports = router;