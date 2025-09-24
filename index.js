const express = require("express");
const mongoose = require("mongoose");
const Url = require("./url.modal");
require("dotenv").config({ path: ".env" });

const app = express();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("connection to mongo success"))
  .catch(() => console.log("falied to connect"));

// to read the body
app.use(express.json());

// to create the short url
app.post("/", async (req, res) => {
  try {
    const { title, url } = req.body || {};

    if (!title || !url) {
      return res.status(400).json({
        status: "failed",
        message: "both title and url must be present",
      });
    }

    const timestamp = Date.now();

    const mongoData = {
      title,
      fullUrl: url,
      shortUrl: timestamp,
    };

    const doc = new Url(mongoData);
    await doc.save();

    res.status(201).json({
      status: "success",
      shortUrl: `${process.env.BASE_URL}/${timestamp}`,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: "failed", message: error.message });
  }
});

// to get the full url form short url
app.get("/:shortUrl", async (req, res) => {
  const { shortUrl } = req.params;

  if (!shortUrl) {
    return res
      .status(400)
      .json({ status: "failed", message: "short url is required" });
  }

  const mongoDoc = await Url.findOne({ shortUrl }).lean();

  if (!mongoDoc) {
    return res.status(400).json({
      status: "failed",
      message: "no url found against the provided short url",
    });
  }

  res.redirect(mongoDoc.fullUrl);
});

app.listen(process.env.PORT, () =>
  console.log(`running on port ${process.env.PORT}`)
);
