const mongoose = require("mongoose");

const URLSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    minlength: [3, "Name must be at least 3 characters long"],
  },
  fullUrl: {
    type: String,
  },
  shortUrl: {
    type: String,
    unique: [true, "short url should be unique"],
  },
});

const Url = mongoose.model("Url", URLSchema, "Url");

module.exports = Url;
