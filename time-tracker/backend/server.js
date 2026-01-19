const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/timetracker");

const ActivitySchema = new mongoose.Schema({
  website: String,
  timeSpent: Number,
  category: String,
  date: { type: Date, default: Date.now }
});

const Activity = mongoose.model("Activity", ActivitySchema);

const productiveSites = ["github.com", "leetcode.com", "stackoverflow.com"];

app.post("/track", async (req, res) => {
  const { website, timeSpent } = req.body;

  const category = productiveSites.includes(website)
    ? "Productive"
    : "Unproductive";

  await Activity.create({ website, timeSpent, category });
  res.send({ status: "saved" });
});

app.get("/analytics", async (req, res) => {
  const data = await Activity.find();
  res.json(data);
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
