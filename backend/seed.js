const mongoose = require("mongoose");
const Job = require("./models/Job");

mongoose.connect("mongodb://127.0.0.1:27017/digitalhire")
  .then(async () => {
    console.log("MongoDB Connected");

    await Job.deleteMany();

    await Job.insertMany([
      {
        title: "Frontend Developer",
        company: "Google",
        category: "IT",
        type: "fulltime",
        location: "Bangalore",
        description: "React, JS, UI development"
      },
      {
        title: "Data Analyst",
        company: "Amazon",
        category: "Data",
        type: "internship",
        location: "Hyderabad",
        description: "SQL, Python, Analytics"
      },
      {
        title: "UI Designer",
        company: "Microsoft",
        category: "Design",
        type: "remote",
        location: "Remote",
        description: "Figma, UX"
      }
    ]);

    console.log("Data Inserted ✅");
    process.exit();
  })
  .catch(err => console.log(err));